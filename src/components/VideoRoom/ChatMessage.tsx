import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from "date-fns";
import clsx from "clsx";
import { FileText, Download } from "lucide-react";

import { LiveClassMessage } from "@/redux/features/liveClassMessage/liveClassMessageApi";

export interface ChatMessageProps {
  message: LiveClassMessage;
  isMe: boolean;
}

export default function ChatMessage({ message, isMe }: ChatMessageProps) {
  const time = format(new Date(message.createdAt), "h:mm a");

  return (
    <div className={clsx("flex gap-3 w-full", isMe ? "justify-end" : "justify-start")}>
      {!isMe && (
        <Avatar className="w-8 h-8 shrink-0 mt-1">
          <AvatarImage src={message.sender?.profile?.avatarUrl} />
          <AvatarFallback className="bg-gray-200 text-xs text-gray-700">
            {message.sender?.fullName?.charAt(0) || "U"}
          </AvatarFallback>
        </Avatar>
      )}

      <div className={clsx("flex flex-col max-w-[75%]", isMe ? "items-end" : "items-start")}>
        {!isMe && (
          <div className="flex items-center gap-2 mb-1 pl-1">
            <span className="text-xs font-semibold text-gray-200">{message.sender?.fullName || "User"}</span>
            {message.sender?.role === "TEACHER" && (
              <span className="text-[10px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded font-medium">
                Tutor
              </span>
            )}
          </div>
        )}

        <div
          className={clsx(
            "px-4 py-2.5 rounded-2xl text-sm break-words max-w-full flex flex-col gap-2",
            isMe
              ? "bg-[#13322B] text-white rounded-br-sm"
              : "bg-white/10 text-gray-100 rounded-bl-sm"
          )}
        >
          {message.messageType === "RESOURCE" && message.resourceUrl && (
            <div className="bg-black/20 rounded-xl overflow-hidden max-w-xs">
              {message.resourceMimeType?.startsWith("image/") || message.resourceUrl.match(/\.(jpeg|jpg|gif|png|webp)$/i) ? (
                <a href={message.resourceUrl} target="_blank" rel="noopener noreferrer" className="block relative group">
                  <img src={message.resourceUrl} alt={message.resourceName || "Image"} className="w-full h-auto max-h-48 object-cover hover:opacity-90 transition-opacity" />
                </a>
              ) : (
                <a href={message.resourceUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 hover:bg-black/30 transition-colors">
                  <div className="bg-[#1A3C34] p-2 rounded-lg text-emerald-400">
                    <FileText size={20} />
                  </div>
                  <div className="flex flex-col flex-1 min-w-0">
                    <span className="font-semibold text-[13px] truncate">{message.resourceName}</span>
                    <span className="text-[11px] text-gray-400">{message.resourceSize || "Document"}</span>
                  </div>
                  <div className="text-gray-400">
                    <Download size={16} />
                  </div>
                </a>
              )}
            </div>
          )}
          {message.content && <span>{message.content}</span>}
        </div>

        <span className="text-[10px] text-gray-400 mt-1 px-1">{time}</span>
      </div>
    </div>
  );
}
