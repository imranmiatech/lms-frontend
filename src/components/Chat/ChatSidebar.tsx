
import { Search } from "lucide-react";
import { useGetConversationsQuery } from "../../redux/features/chat/chatApi";
import { useAppDispatch, useAppSelector } from "../../redux/hooks/redux-hook";
import { setActiveConversationId } from "../../redux/features/chat/chatSlice";
import { formatDistanceToNow } from "date-fns";

interface ChatSidebarProps {
  className?: string;
}

export default function ChatSidebar({ className = "" }: ChatSidebarProps) {
  const dispatch = useAppDispatch();
  const { data: conversations, isLoading } = useGetConversationsQuery();
  const activeConversationId = useAppSelector(
    (state) => state.chat.activeConversationId
  );
  const currentUser = useAppSelector((state) => state.auth.user);

  const onlineUsers = useAppSelector((state) => state.chat.onlineUsers);

  if (isLoading) {
    return (
      <div
        className={`flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm ${className}`}
      >
        <div className="p-4 border-b border-gray-100 flex items-center justify-center h-[72px]">
          <span className="text-gray-400 text-sm">Loading conversations...</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm ${className}`}
    >
      {/* Search Bar */}
      <div className="p-4 border-b border-gray-100">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={16}
          />
          <input
            type="text"
            placeholder="Search messages..."
            className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13px] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto">
        {!conversations || conversations.length === 0 ? (
          <div className="p-8 text-center text-gray-400 text-sm">
            No conversations yet.
          </div>
        ) : (
          conversations.map((conv) => {
            // Find the other participant (not the current user)
            const otherParticipant = conv.participants.find(
              (p) => p.userId !== currentUser?.id && p.user?.email !== currentUser?.email
            );

            const displayName =
              otherParticipant?.user?.fullName || "Unknown User";
            const avatarUrl = otherParticipant?.user?.profile?.avatarUrl;
            const isOnline = otherParticipant ? onlineUsers.includes(otherParticipant.userId) : false;

            // Last message preview
            const lastMessage = conv.messages?.[0];
            const isActive = activeConversationId === conv.id;

            return (
              <button
                key={conv.id}
                onClick={() => dispatch(setActiveConversationId(conv.id))}
                className={`w-full p-4 flex items-start gap-3 border-b border-gray-50 transition-colors text-left ${
                  isActive ? "bg-blue-50/70" : "hover:bg-gray-50"
                }`}
              >
                {/* Avatar */}
                <div className="relative shrink-0">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={displayName}
                      className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-lg border-2 border-white shadow-sm">
                      {displayName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  {/* Online status dot */}
                  {isOnline && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <h3 className="font-semibold text-gray-900 text-[14px] truncate pr-2">
                      {displayName}
                    </h3>
                    <span className="text-[11px] text-gray-400 whitespace-nowrap shrink-0">
                      {lastMessage
                        ? formatDistanceToNow(new Date(lastMessage.createdAt), {
                            addSuffix: false,
                          })
                        : ""}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <p
                      className={`text-[13px] truncate pr-2 ${
                        conv.unreadCount && conv.unreadCount > 0
                          ? "text-gray-900 font-medium"
                          : "text-gray-500"
                      }`}
                    >
                      {lastMessage?.content ?? "No messages yet"}
                    </p>

                    {/* Unread badge */}
                    {conv.unreadCount && conv.unreadCount > 0 ? (
                      <span className="bg-blue-600 text-white text-[11px] font-bold px-1.5 py-0.5 rounded-full shrink-0 min-w-[20px] text-center">
                        {conv.unreadCount}
                      </span>
                    ) : null}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
