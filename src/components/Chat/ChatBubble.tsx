import React from "react";
import { Message } from "../../types/chat.types";
import { useAppSelector } from "../../redux/hooks/redux-hook";
import { format } from "date-fns";
import { Check, CheckCheck } from "lucide-react";

interface ChatBubbleProps {
  message: Message;
  isRead: boolean;
}

export default function ChatBubble({ message, isRead }: ChatBubbleProps) {
  const currentUser = useAppSelector((state) => state.auth.user);
  
  // Robust check: Compare senderId, sender object id, or email (fallback)
  const isMine = 
    message.senderId === currentUser?.id || 
    message.sender?.id === currentUser?.id || 
    message.sender?.email === currentUser?.email;

  return (
    <div className={`flex flex-col mb-4 ${isMine ? "items-end" : "items-start"}`}>
      {/* Sender Name — only show for the other person */}
      {!isMine && (
        <span className="text-xs text-gray-500 mb-1 ml-2">
          {message.sender?.fullName}
        </span>
      )}

      {/* Message Bubble */}
      <div
        className={`max-w-[75%] lg:max-w-[65%] rounded-2xl px-4 py-2.5 shadow-sm ${
          isMine
            ? "bg-blue-600 text-white rounded-tr-sm"
            : "bg-white text-gray-800 border border-gray-100 rounded-tl-sm"
        }`}
      >
        <p className="text-[14px] leading-relaxed break-words whitespace-pre-wrap">
          {message.isDeleted ? (
            <span className="italic opacity-70">This message was deleted</span>
          ) : (
            message.content
          )}
        </p>

        {/* Edited indicator */}
        {message.isEdited && !message.isDeleted && (
          <span
            className={`text-[10px] mt-0.5 block ${
              isMine ? "text-blue-200" : "text-gray-400"
            }`}
          >
            (edited)
          </span>
        )}
      </div>

      {/* Time and Read Status */}
      <div
        className={`flex items-center gap-1 mt-1 ${
          isMine ? "text-gray-400" : "text-gray-400 ml-2"
        }`}
      >
        <span className="text-[11px]">
          {format(new Date(message.createdAt), "hh:mm a")}
        </span>

        {/* Show read/sent tick only for own messages */}
        {isMine && (
          <span className="ml-0.5">
            {isRead ? (
              <CheckCheck size={14} className="text-blue-500" />
            ) : (
              <Check size={14} />
            )}
          </span>
        )}
      </div>
    </div>
  );
}
