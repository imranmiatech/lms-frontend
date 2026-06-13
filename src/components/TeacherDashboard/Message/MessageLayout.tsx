import React from "react";
import ChatSidebar from "../../../components/Chat/ChatSidebar";
import ChatArea from "../../../components/Chat/ChatArea";
import { useAppSelector } from "../../../redux/hooks/redux-hook";

export default function MessageLayout() {
  const activeConversationId = useAppSelector(
    (state) => state.chat.activeConversationId,
  );
  const isListView = activeConversationId === null;

  return (
    <div className="bg-[#F9FAFB] h-full min-h-[500px] flex flex-col overflow-hidden">
      <div
        className={`mb-4 lg:mb-6 ${!isListView ? "hidden lg:block" : "block"}`}
      >
        <h1 className="text-[22px] md:text-[26px] lg:text-[28px] font-medium text-gray-900 leading-tight">
          Messages
        </h1>
        <p className="text-[13px] lg:text-[14px] text-gray-500 mt-1">
          Easy contact with your students
        </p>
      </div>

      <div className="flex-1 flex gap-0 lg:gap-5 min-h-0">
        <div
          className={`
          w-full lg:w-[280px] xl:w-[320px] shrink-0
          ${isListView ? "flex flex-col h-full" : "hidden lg:flex lg:flex-col lg:h-full"}
        `}
        >
          <ChatSidebar className="flex-1 overflow-hidden" />
        </div>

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
