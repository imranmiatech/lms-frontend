import { useState, useEffect } from "react";
import { Socket } from "socket.io-client";
import { toast } from "sonner";
import {
  useGetGroupMessagesQuery,
  useGetPrivateMessagesQuery,
  useShareGroupResourceMutation,
  useSharePrivateResourceMutation,
  LiveClassMessage,
} from "@/redux/features/liveClassMessage/liveClassMessageApi";
import { RoomContext } from "./useLiveClassPresence";

interface UseLiveChatProps {
  roomContext: RoomContext;
  socket: Socket | null;
  isConnected: boolean;
}

export function useLiveChat({ roomContext, socket, isConnected }: UseLiveChatProps) {
  const [messages, setMessages] = useState<LiveClassMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const isGroup = roomContext.roomType === "GROUP";

  // History fetch logic
  const { data: groupData, isLoading: groupLoading } = useGetGroupMessagesQuery(
    {
      courseId: roomContext.courseId!,
      index: roomContext.curriculumIndex!,
      params: { limit: 100 },
    },
    { skip: !isGroup || !roomContext.courseId }
  );

  const { data: privateData, isLoading: privateLoading } = useGetPrivateMessagesQuery(
    {
      paymentId: roomContext.paymentId!,
      params: { limit: 100 },
    },
    { skip: isGroup || !roomContext.paymentId }
  );

  const [shareGroupResource, { isLoading: isSharingGroup }] = useShareGroupResourceMutation();
  const [sharePrivateResource, { isLoading: isSharingPrivate }] = useSharePrivateResourceMutation();
  const isUploading = isSharingGroup || isSharingPrivate;
  const isLoadingHistory = groupLoading || privateLoading;

  // Initialize messages from history
  useEffect(() => {
    if (isGroup && groupData?.success) {
      const msgs = [...groupData.data.messages].reverse();
      setMessages(msgs);
    } else if (!isGroup && privateData?.success) {
      const msgs = [...privateData.data.messages].reverse();
      setMessages(msgs);
    }
  }, [groupData, privateData, isGroup]);

  // Socket logic
  useEffect(() => {
    if (!socket || !isConnected) return;

    socket.emit("live-class:join", roomContext, (response: any) => {
      if (response?.event === "live-class:joined") {
        console.log("Successfully joined chat room.");
      }
    });

    const handleNewMessage = (message: LiveClassMessage) => {
      setMessages((prev) => {
        if (prev.find((m) => m.id === message.id)) return prev;
        return [...prev, message];
      });
    };

    socket.on("live-class:new-message", handleNewMessage);

    return () => {
      socket.off("live-class:new-message", handleNewMessage);
      socket.emit("live-class:leave", roomContext);
    };
  }, [socket, isConnected, roomContext]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() && !selectedFile) return;
    if (!socket || !isConnected) return;

    if (selectedFile) {
      try {
        const formData = new FormData();
        formData.append("file", selectedFile);
        if (inputText.trim()) {
          formData.append("content", inputText.trim());
        }

        if (isGroup) {
          await shareGroupResource({
            courseId: roomContext.courseId!,
            index: roomContext.curriculumIndex!,
            data: formData,
          }).unwrap();
        } else {
          await sharePrivateResource({
            paymentId: roomContext.paymentId!,
            data: formData,
          }).unwrap();
        }

        setSelectedFile(null);
        setInputText("");
      } catch (err) {
        toast.error("Failed to send file. Please try again.");
      }
      return;
    }

    const payload = {
      ...roomContext,
      content: inputText.trim(),
    };

    socket.emit("live-class:message", payload, () => {
      // Message acknowledged
    });

    setInputText("");
  };

  return {
    messages,
    inputText,
    setInputText,
    selectedFile,
    setSelectedFile,
    isUploading,
    isLoadingHistory,
    handleSendMessage,
  };
}
