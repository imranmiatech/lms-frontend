import React from "react";
import ChatSidebar from "../../../components/Chat/ChatSidebar";
import ChatArea from "../../../components/Chat/ChatArea";
import { useAppSelector } from "../../../redux/hooks/redux-hook";

export default function MessagesPage() {
  const activeConversationId = useAppSelector(
    (state) => state.chat.activeConversationId,
  );
  const isListView = activeConversationId === null;

  return (
    <div className="w-full flex flex-col h-full min-h-[500px] overflow-hidden">
      {/* Header - Hidden on Mobile/Tablet when chat is open */}
      <div
        className={`mb-4 lg:mb-6 shrink-0 ${!isListView ? "hidden lg:block" : "block"}`}
      >
        <h1 className="text-[24px] sm:text-[28px] font-semibold text-[#111827] mb-1 sm:mb-2">
          Messages
        </h1>
        <p className="text-[14px] sm:text-[15px] text-[#6B7280]">
          Easy contact with your mentor
        </p>
      </div>

      {/* Main Chat Container */}
      <div className="flex-1 flex gap-0 lg:gap-6 overflow-hidden min-h-0">
        {/* Left Sidebar - Chat List */}
        <div
          className={`
            w-full lg:w-[320px] xl:w-[380px] shrink-0
            ${isListView ? "flex flex-col h-full" : "hidden lg:flex lg:flex-col lg:h-full"}
          `}
        >
          <ChatSidebar className="flex-1 overflow-hidden" />
        </div>

        {/* Right Area - Chat Window */}
        <div
          className={`
            flex-1 min-w-0 flex flex-col h-full overflow-hidden
            ${!isListView ? "flex" : "hidden lg:flex"}
          `}
        >
          <ChatArea className="flex-1 h-full" />
        </div>
      </div>
    </div>
  );
}
