import { useEffect } from "react";
import { useSocket } from "../context/SocketContext";
import { useAppDispatch, useAppSelector } from "../redux/hooks/redux-hook";
import {
  addTypingUser,
  removeTypingUser,
  setOnlineUsers,
  updateUserPresence,
} from "../redux/features/chat/chatSlice";
import { chatApi } from "../redux/features/chat/chatApi";
import { Message } from "../types/chat.types";

interface SendMessageOptions {
  messageType?: Message["messageType"];
  fileUrl?: string | null;
}

export const useChatSocket = () => {
  const { socket, isConnected } = useSocket();
  const dispatch = useAppDispatch();
  const activeConversationId = useAppSelector(
    (state) => state.chat.activeConversationId
  );
  const currentUser = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    if (!socket || !isConnected) return;

    // 1. Join active conversation room when it changes
    if (activeConversationId) {
      socket.emit("joinConversation", { conversationId: activeConversationId });
      socket.emit("markAsRead", { conversationId: activeConversationId });
    }

    // Helper: add a new message to the RTK Query cache
    const addMessageToCache = (message: Message) => {
      dispatch(
        chatApi.util.updateQueryData(
          "getMessages",
          { conversationId: message.conversationId },
          (draft) => {
            // Check for an optimistic message that matches this real message
            const optimisticIndex = draft.messages.findIndex(
              (m) => m.id.startsWith("optimistic-") && m.content === message.content
            );
            
            if (optimisticIndex !== -1) {
              // Replace optimistic message with the real one from server
              draft.messages[optimisticIndex] = message;
            } else {
              // Standard duplicate check
              const alreadyExists = draft.messages.some((m) => m.id === message.id);
              if (!alreadyExists) {
                draft.messages.push(message);
              }
            }
          }
        )
      );
      
      // Force RTK Query to refetch messages if this is the first message 
      // (because updateQueryData silently fails if cache doesn't exist yet)
      dispatch(chatApi.util.invalidateTags([{ type: "Message", id: `LIST-${message.conversationId}` }]));

      // Refresh sidebar: last message preview + unread count
      dispatch(chatApi.util.invalidateTags(["Conversation"]));
    };

    // 2. "messageSent" — server confirms YOUR message was saved
    // Docs: socket.on('messageSent', (response) => { response.data = message object })
    const handleMessageSent = (response: { event: string; data: Message }) => {
      if (response?.data) {
        addMessageToCache(response.data);
      }
    };

    // 3. "newMessage" — broadcast to ALL participants (including sender)
    // NOTE: backend may send both messageSent AND newMessage for the sender.
    // We use the duplicate check in addMessageToCache to prevent double-render.
    const handleNewMessage = (message: Message) => {
      addMessageToCache(message);

      // If currently in this conversation, mark as read immediately
      if (activeConversationId === message.conversationId) {
        socket.emit("markAsRead", { conversationId: activeConversationId });
      }
    };

    // 4. Typing indicators
    const handleUserTyping = (data: {
      userId: string;
      email: string;
      conversationId: string;
    }) => {
      dispatch(addTypingUser(data));
    };

    const handleUserStoppedTyping = (data: {
      userId: string;
      conversationId: string;
    }) => {
      dispatch(removeTypingUser(data));
    };

    // 5. Read receipts
    const handleMessageRead = () => {
      dispatch(chatApi.util.invalidateTags(["Conversation"]));
    };

    // 6. Presence / Online status
    const handlePresenceSnapshot = (data: { onlineUserIds: string[] }) => {
      dispatch(setOnlineUsers(data.onlineUserIds));
    };

    const handleUserPresence = (data: { userId: string; isOnline: boolean }) => {
      dispatch(updateUserPresence(data));
    };

    // 7. Socket-level error
    const handleError = (error: { message: string }) => {
      console.error("[Socket] Error:", error.message);
    };

    socket.on("messageSent", handleMessageSent);
    socket.on("newMessage", handleNewMessage);
    socket.on("userTyping", handleUserTyping);
    socket.on("userStoppedTyping", handleUserStoppedTyping);
    socket.on("messageRead", handleMessageRead);
    socket.on("presenceSnapshot", handlePresenceSnapshot);
    socket.on("userPresence", handleUserPresence);
    socket.on("error", handleError);

    return () => {
      if (activeConversationId) {
        socket.emit("leaveConversation", { conversationId: activeConversationId });
      }
      socket.off("messageSent", handleMessageSent);
      socket.off("newMessage", handleNewMessage);
      socket.off("userTyping", handleUserTyping);
      socket.off("userStoppedTyping", handleUserStoppedTyping);
      socket.off("messageRead", handleMessageRead);
      socket.off("presenceSnapshot", handlePresenceSnapshot);
      socket.off("userPresence", handleUserPresence);
      socket.off("error", handleError);
    };
  }, [socket, isConnected, activeConversationId, dispatch]);

  // --- Expose helper functions for the UI ---

  const sendMessage = (
    conversationId: string,
    content: string,
    options: SendMessageOptions = {},
  ) => {
    // Guard: must be connected before emitting
    if (!socket || !isConnected) {
      console.warn("[Socket] Cannot send message: not connected");
      return;
    }

    // --- Optimistic Update ---
    if (currentUser) {
      const tempId = `optimistic-${Date.now()}`;
      const messageType = options.messageType || "TEXT";
      const fileUrl = options.fileUrl || null;
      const optimisticMessage: Message = {
        id: tempId,
        conversationId,
        senderId: currentUser.id,
        content,
        messageType,
        fileUrl,
        isEdited: false,
        isDeleted: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        sender: {
          id: currentUser.id,
          fullName: currentUser.name || "You",
          email: currentUser.email,
          role: currentUser.role as "STUDENT" | "TUTOR" | "ADMIN",
        },
      };
      
      dispatch(
        chatApi.util.updateQueryData(
          "getMessages",
          { conversationId },
          (draft) => {
            draft.messages.push(optimisticMessage);
          }
        )
      );
    }
    // -------------------------

    // Docs: socket.emit('sendMessage', { conversationId, content, messageType, fileUrl })
    socket.emit("sendMessage", {
      conversationId,
      content,
      messageType: options.messageType || "TEXT",
      fileUrl: options.fileUrl || null,
    });
  };

  const startTyping = (conversationId: string) => {
    if (socket && isConnected) {
      socket.emit("typing", { conversationId });
    }
  };

  const stopTyping = (conversationId: string) => {
    if (socket && isConnected) {
      socket.emit("stopTyping", { conversationId });
    }
  };

  return { sendMessage, startTyping, stopTyping, isConnected };
};
