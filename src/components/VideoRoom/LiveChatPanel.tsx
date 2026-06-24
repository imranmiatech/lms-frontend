import React, { useRef, useEffect } from "react";
import { Send, X, Loader2, Paperclip, FileText } from "lucide-react";
import ChatMessage from "./ChatMessage";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import { useLiveChat } from "@/hooks/videoRoom/useLiveChat";
import { RoomContext } from "@/hooks/videoRoom/useLiveClassPresence";

interface LiveChatPanelProps {
  roomContext: RoomContext;
  socket: any;
  isConnected: boolean;
  onClose: () => void;
}

export default function LiveChatPanel({ roomContext, socket, isConnected, onClose }: LiveChatPanelProps) {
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

  const {
    messages,
    inputText,
    setInputText,
    selectedFile,
    setSelectedFile,
    isUploading,
    isLoadingHistory,
    handleSendMessage,
  } = useLiveChat({
    roomContext,
    socket,
    isConnected,
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      if (file.size > 20 * 1024 * 1024) {
        // We handle this inside the hook or keep simple toast here.
        // Actually, we imported toast in useLiveChat so we can do it there, but here is fine too.
        setSelectedFile(file); // size validation could also be inside setSelectedFile or here.
      } else {
        setSelectedFile(file);
      }
    }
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
