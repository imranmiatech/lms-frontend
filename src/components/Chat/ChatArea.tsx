import React, { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  Paperclip,
  Send,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useAppDispatch, useAppSelector } from "../../redux/hooks/redux-hook";
import { setActiveConversationId } from "../../redux/features/chat/chatSlice";
import {
  useGetConversationDetailsQuery,
  useGetMessagesQuery,
} from "../../redux/features/chat/chatApi";
import { useChatSocket } from "../../hooks/useChatSocket";
import ChatBubble from "./ChatBubble";
import TypingIndicator from "./TypingIndicator";

interface ChatAreaProps {
  className?: string;
}

const MAX_ATTACHMENT_SIZE = 5 * 1024 * 1024;

const fileToDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

export default function ChatArea({ className = "" }: ChatAreaProps) {
  const dispatch = useAppDispatch();
  const [input, setInput] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Read from Redux store
  const activeConversationId = useAppSelector(
    (state) => state.chat.activeConversationId
  );
  const typingUsersState = useAppSelector((state) => state.chat.typingUsers);
  const currentUser = useAppSelector((state) => state.auth.user);
  const onlineUsers = useAppSelector((state) => state.chat.onlineUsers);

  // Socket helpers
  const { sendMessage, startTyping, stopTyping, isConnected } = useChatSocket();

  // RTK Query — skip if no active conversation
  const { data: conversation } = useGetConversationDetailsQuery(
    activeConversationId ?? "",
    { skip: !activeConversationId }
  );

  const { data: messagesData, isLoading: isLoadingMessages } =
    useGetMessagesQuery(
      { conversationId: activeConversationId ?? "" },
      { skip: !activeConversationId }
    );

  // Auto scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messagesData?.messages.length]);

  // Typing indicator: fire startTyping, auto-stop after 2s of inactivity
  useEffect(() => {
    if (!activeConversationId) return;

    // If input is empty, immediately stop typing and don't set a timeout
    if (!input.trim()) {
      stopTyping(activeConversationId);
      return;
    }

    startTyping(activeConversationId);

    const timeout = setTimeout(() => {
      stopTyping(activeConversationId);
    }, 2000);

    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input, activeConversationId]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_ATTACHMENT_SIZE) {
      toast.error("File must be 5MB or smaller.");
      e.target.value = "";
      return;
    }

    setSelectedFile(file);
  };

  const removeSelectedFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!input.trim() && !selectedFile) || !activeConversationId || isSending) {
      return;
    }

    try {
      setIsSending(true);
      const trimmedInput = input.trim();

      if (selectedFile) {
        const fileUrl = await fileToDataUrl(selectedFile);
        const isImage = selectedFile.type.startsWith("image/");
        sendMessage(
          activeConversationId,
          trimmedInput || selectedFile.name,
          {
            messageType: isImage ? "IMAGE" : "FILE",
            fileUrl,
          },
        );
        removeSelectedFile();
      } else {
        sendMessage(activeConversationId, trimmedInput);
      }

      setInput("");
      stopTyping(activeConversationId);
    } catch (error) {
      console.error("Failed to send attachment:", error);
      toast.error("Could not send the attachment.");
    } finally {
      setIsSending(false);
    }
  };

  // Empty state — no conversation selected
  if (!activeConversationId) {
    return (
      <div
        className={`flex-1 flex flex-col items-center justify-center bg-white rounded-2xl border border-gray-100 shadow-sm ${className}`}
      >
        <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full flex items-center justify-center mb-5 shadow-inner border border-white">
          <MessageSquare className="text-blue-500/80" size={36} strokeWidth={1.5} />
        </div>
        <h3 className="text-gray-900 font-semibold mb-2 text-xl tracking-tight">
          Your Messages
        </h3>
        <p className="text-gray-500 text-[15px] max-w-[260px] text-center leading-relaxed">
          Select a conversation from the sidebar to view details and start chatting.
        </p>
      </div>
    );
  }

  // Find the other participant to show their info in the header
  const otherParticipant = conversation?.participants.find(
    (p) => p.userId !== currentUser?.id && p.user?.email !== currentUser?.email
  );

  // Determine if our messages are read by checking the other participant's lastReadAt
  const otherReadAt = otherParticipant?.lastReadAt
    ? new Date(otherParticipant.lastReadAt).getTime()
    : 0;

  const isOnline = otherParticipant ? onlineUsers.includes(otherParticipant.userId) : false;

  const displayName = otherParticipant?.user?.fullName ?? "Unknown User";
  const avatarUrl = otherParticipant?.user?.profile?.avatarUrl;
  const role = otherParticipant?.user?.role === "TUTOR" ? "Teacher" : "Student";
  const typingUserIds = typingUsersState[activeConversationId] ?? [];
  const typingUserNames = typingUserIds.map((id) => {
    const participant = conversation?.participants.find((p) => p.userId === id);
    return participant?.user?.fullName ?? "Someone";
  });

  return (
    <div
      className={`flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden ${className}`}
    >
      {/* Chat Header */}
      <div className="h-[72px] px-4 sm:px-6 border-b border-gray-100 flex items-center gap-3 bg-white shrink-0">
        {/* Mobile back button */}
        <button
          className="lg:hidden p-2 -ml-2 text-gray-500 hover:bg-gray-50 rounded-lg"
          onClick={() => dispatch(setActiveConversationId(null))}
        >
          <ArrowLeft size={20} />
        </button>

        {/* Avatar */}
        <div className="relative shrink-0">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={displayName}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-white shadow-sm"
            />
          ) : (
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-lg border-2 border-white shadow-sm">
              {displayName.charAt(0).toUpperCase()}
            </div>
          )}
          {isOnline && (
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
          )}
        </div>

        <div>
          <h2 className="font-semibold text-gray-900 text-[15px]">
            {displayName}
          </h2>
          <p className="text-[12px] text-gray-500">{role}</p>
        </div>

        {/* Connection status — helpful for debugging */}
        {/* <div className="ml-auto flex items-center gap-1.5">
          <div
            className={`w-2 h-2 rounded-full ${
              isConnected ? "bg-green-500" : "bg-red-400"
            }`}
          />
          <span className="text-[11px] text-gray-400 hidden sm:inline">
            {isConnected ? "Connected" : "Reconnecting..."}
          </span>
        </div> */}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50/30">
        {isLoadingMessages ? (
          <div className="h-full flex items-center justify-center text-gray-400 text-sm">
            Loading messages...
          </div>
        ) : !messagesData?.messages.length ? (
          <div className="h-full flex items-center justify-center text-gray-400 text-sm">
            No messages yet. Say hi! 👋
          </div>
        ) : (
          <div className="flex flex-col">
            {messagesData.messages.map((msg) => {
              // A message is "read" if created before the other side's lastReadAt
              const isRead =
                new Date(msg.createdAt).getTime() <= otherReadAt;
              return <ChatBubble key={msg.id} message={msg} isRead={isRead} />;
            })}

            {/* Typing dots */}
            <TypingIndicator typingUsers={typingUserNames} />

            {/* Scroll anchor */}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-100 shrink-0">
        {selectedFile && (
          <div className="max-w-[1000px] mx-auto mb-3 flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
                {selectedFile.type.startsWith("image/") ? (
                  <ImageIcon size={20} />
                ) : (
                  <FileText size={20} />
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-800">
                  {selectedFile.name}
                </p>
                <p className="text-xs text-gray-500">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={removeSelectedFile}
              className="rounded-lg p-2 text-gray-400 hover:bg-white hover:text-gray-700"
              title="Remove attachment"
            >
              <X size={18} />
            </button>
          </div>
        )}

        <form
          onSubmit={handleSend}
          className="flex items-center gap-2 max-w-[1000px] mx-auto"
        >
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip"
            onChange={handleFileChange}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2.5 text-gray-400 hover:bg-gray-100 rounded-xl transition-colors shrink-0"
            title="Attach image or file"
          >
            <Paperclip size={20} />
          </button>

          <div className="flex-1 flex items-center bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2.5 gap-2 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
            <input
              type="text"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) handleSend(e);
              }}
              className="flex-1 text-[14px] text-gray-700 bg-transparent outline-none placeholder-gray-400"
            />
            <button
              type="submit"
              disabled={(!input.trim() && !selectedFile) || !isConnected || isSending}
              title={!isConnected ? "Not connected to chat server" : "Send message"}
              className={`transition-colors ${
                (input.trim() || selectedFile) && isConnected && !isSending
                  ? "text-blue-600 hover:text-blue-700"
                  : "text-gray-300 cursor-not-allowed"
              }`}
            >
              <Send size={20} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
