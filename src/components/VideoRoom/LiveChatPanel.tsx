import React, { useEffect, useState, useRef } from "react";
import { Send, X, Loader2, Paperclip, FileText } from "lucide-react";
import { useLiveClassSocket } from "@/hooks/useLiveClassSocket";
import ChatMessage from "./ChatMessage";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import {
  useGetGroupMessagesQuery,
  useGetPrivateMessagesQuery,
  useShareGroupResourceMutation,
  useSharePrivateResourceMutation,
  LiveClassMessage,
} from "@/redux/features/liveClassMessage/liveClassMessageApi";
import { toast } from "sonner";

interface LiveChatPanelProps {
  roomContext: {
    roomType: "GROUP" | "PRIVATE";
    courseId?: string;
    curriculumIndex?: number;
    paymentId?: string;
  };
  onClose: () => void;
}

export default function LiveChatPanel({ roomContext, onClose }: LiveChatPanelProps) {
  const { socket, isConnected } = useLiveClassSocket();
  const [messages, setMessages] = useState<LiveClassMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const user = useAppSelector((state) => state.auth.user);
  let userId = user?.id || (user as any)?.userId;
  
  if (!userId) {
    const token = Cookies.get("token");
    if (token) {
      try {
        const decoded: any = jwtDecode(token);
        userId = decoded?.id || decoded?.userId;
      } catch (e) {}
    }
  }

  // History fetch logic
  const isGroup = roomContext.roomType === "GROUP";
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
      // API usually returns newest first if paginated, but we want oldest first for chat view
      // Let's assume the backend returns them in chronological order or we reverse them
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

    // Join room
    socket.emit(
      "live-class:join",
      roomContext,
      (response: any) => {
        if (response?.event === "live-class:joined") {
          console.log("Successfully joined chat room.");
        }
      }
    );

    // Listen to new messages
    const handleNewMessage = (message: LiveClassMessage) => {
      setMessages((prev) => {
        // Prevent duplicate if we just sent it (though socket usually doesn't echo if not configured, 
        // backend LiveClassMessageGateway uses .to() which broadcasts to everyone INCLUDING sender if not careful.
        // Actually .to() emits to everyone. Let's just append and rely on unique IDs or trust the backend.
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

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      if (file.size > 20 * 1024 * 1024) {
        toast.error("File size must be less than 20MB");
        return;
      }
      setSelectedFile(file);
    }
  };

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

    // Normal text message via socket
    const payload = {
      ...roomContext,
      content: inputText.trim(),
    };

    socket.emit("live-class:message", payload, (response: any) => {
      if (response?.event === "live-class:message-sent") {
        // We rely on the broadcast `live-class:new-message` to show it.
      }
    });

    setInputText("");
  };

  return (
    <div className="flex flex-col h-full w-full bg-black/40 backdrop-blur-xl border-l border-white/10 relative">
      <div className="flex items-center justify-between p-4 border-b border-white/10 shrink-0">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          Class Chat
          {!isConnected && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse ml-1" title="Disconnected"></span>}
          {isConnected && <span className="w-2 h-2 rounded-full bg-green-500 ml-1" title="Connected"></span>}
        </h2>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-white/10 text-gray-300 transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {isLoadingHistory ? (
          <div className="flex-1 flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
          </div>
        ) : messages.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
            No messages yet. Be the first to say hello!
          </div>
        ) : (
          messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg}
              isMe={msg.sender?.id === userId}
            />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form
        onSubmit={handleSendMessage}
        className="p-4 border-t border-white/10 shrink-0 bg-black/20"
      >
        {selectedFile && (
          <div className="mb-3 flex items-center justify-between bg-black/40 p-2.5 rounded-xl border border-emerald-500/30">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="bg-emerald-500/20 p-1.5 rounded-lg text-emerald-400 shrink-0">
                <FileText size={16} />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs text-emerald-100 font-medium truncate">{selectedFile.name}</span>
                <span className="text-[10px] text-emerald-500/70">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedFile(null)}
              className="p-1 hover:bg-white/10 rounded-lg text-gray-400 transition-colors shrink-0"
            >
              <X size={16} />
            </button>
          </div>
        )}

        <div className="flex items-center gap-2">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept=".jpg,.jpeg,.png,.webp,.gif,.pdf"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2.5 hover:bg-white/10 text-gray-400 rounded-xl transition-colors shrink-0"
            disabled={isUploading}
          >
            <Paperclip size={18} />
          </button>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={selectedFile ? "Add a caption..." : "Type a message..."}
            className="flex-1 min-w-0 bg-white/10 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#13322B]"
            disabled={isUploading}
          />
          <button
            type="submit"
            disabled={(!inputText.trim() && !selectedFile) || !isConnected || isUploading}
            className="p-2.5 bg-[#13322B] hover:bg-[#0e2520] text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0 flex items-center justify-center"
          >
            {isUploading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </div>
      </form>
    </div>
  );
}
