// src/pages/AllNotificationsPage.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  Check,
  Trash2,
  Loader2,
  ArrowLeft,
  BookOpen,
  MessageSquare,
  AlertCircle,
  DollarSign,
  Star,
  Inbox,
  CheckCheck,
} from "lucide-react";
import {
  useGetNotificationsQuery,
  useGetUnreadCountQuery,
  useMarkAllAsReadMutation,
  useMarkOneAsReadMutation,
  useDeleteNotificationMutation,
} from "@/redux/features/TeacherDashApi/notification/notificationApi";
import type { Notification } from "@/redux/features/TeacherDashApi/notification/notificationTypes";
import { formatDistanceToNow } from "date-fns";
import toast from "react-hot-toast";

type TabType = "all" | "unread" | "read";

function getNotificationIcon(type: string) {
  switch (type) {
    case "COURSE_UPDATE":
      return <BookOpen className="w-5 h-5 text-emerald-600" />;
    case "MESSAGE":
      return <MessageSquare className="w-5 h-5 text-blue-600" />;
    case "PAYMENT":
      return <DollarSign className="w-5 h-5 text-green-600" />;
    case "REVIEW":
      return <Star className="w-5 h-5 text-yellow-500" />;
    case "ENROLLMENT":
      return <BookOpen className="w-5 h-5 text-purple-600" />;
    case "SYSTEM":
      return <AlertCircle className="w-5 h-5 text-red-600" />;
    default:
      return <Bell className="w-5 h-5 text-orange-500" />;
  }
}

function getRelativeTime(dateString: string): string {
  try {
    return formatDistanceToNow(new Date(dateString), { addSuffix: true });
  } catch {
    return dateString;
  }
}

const ITEMS_PER_PAGE = 15;

const AllNotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [activeTab, setActiveTab] = useState<TabType>("all");

  const isReadParam =
    activeTab === "unread" ? false : activeTab === "read" ? true : undefined;

  const {
    data: responseData,
    isLoading,
    isFetching,
  } = useGetNotificationsQuery({
    page,
    limit: ITEMS_PER_PAGE,
    isRead: isReadParam,
  });

  const { data: unreadData } = useGetUnreadCountQuery();
  const unreadCount = unreadData?.data?.unreadCount ?? 0;

  const [markAllAsRead, { isLoading: isMarkingAll }] =
    useMarkAllAsReadMutation();
  const [markOneAsRead] = useMarkOneAsReadMutation();
  const [deleteNotification] = useDeleteNotificationMutation();

  const notifications: Notification[] = responseData?.data ?? [];
  const meta = responseData?.meta;

  const handleMarkAllRead = async () => {
    try {
      await markAllAsRead().unwrap();
      toast.success("All notifications marked as read");
    } catch {
      toast.error("Failed to mark all as read");
    }
  };

  const handleMarkOneRead = async (
    e: React.MouseEvent,
    id: string
  ) => {
    e.stopPropagation();
    try {
      await markOneAsRead(id).unwrap();
      toast.success("Notification marked as read");
    } catch {
      toast.error("Failed to mark as read");
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    try {
      await deleteNotification(id).unwrap();
      toast.success("Notification deleted");
    } catch {
      toast.error("Failed to delete notification");
    }
  };

  const handleNotificationClick = async (n: Notification) => {
    if (!n.isRead) {
      try {
        await markOneAsRead(n.id).unwrap();
      } catch {
        /* silent */
      }
    }
    if (n.targetUrl) navigate(n.targetUrl);
  };

  const tabs: { key: TabType; label: string }[] = [
    { key: "all", label: "All" },
    { key: "unread", label: "Unread" },
    { key: "read", label: "Read" },
  ];

  return (
    <div className="space-y-6 w-full">
      {/* ── Page Header ─────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer text-gray-500 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-[#0E3128]">
              All Notifications
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Stay up-to-date with all your activities and alerts
            </p>
          </div>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllRead}
            disabled={isMarkingAll}
            className="flex items-center gap-2 bg-[#0E3128] hover:bg-[#1a5040] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer disabled:opacity-50"
          >
            {isMarkingAll ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <CheckCheck className="w-4 h-4" />
            )}
            Mark all as read
            <span className="ml-1 px-1.5 py-0.5 bg-white/20 rounded-full text-xs font-bold">
              {unreadCount}
            </span>
          </button>
        )}
      </div>

      {/* ── Tabs ────────────────────────────────────────────────────────────── */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => {
              setActiveTab(tab.key);
              setPage(1);
            }}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
              activeTab === tab.key
                ? "bg-white text-[#0E3128] shadow-sm"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {tab.label}
            {tab.key === "unread" && unreadCount > 0 && (
              <span className="ml-1.5 px-1.5 py-0.5 bg-orange-400 text-white rounded-full text-[10px] font-bold leading-none">
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Content ─────────────────────────────────────────────────────────── */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
          <Loader2 className="w-8 h-8 text-[#0E3128] animate-spin" />
          <p className="text-sm text-gray-500 font-medium">
            Loading notifications...
          </p>
        </div>
      ) : notifications.length > 0 ? (
        <div
          className={`bg-white border border-gray-100 rounded-2xl shadow-sm divide-y divide-gray-50 overflow-hidden transition-opacity ${
            isFetching ? "opacity-60" : "opacity-100"
          }`}
        >
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => handleNotificationClick(n)}
              className={`p-5 flex items-start gap-4 hover:bg-gray-50/80 transition-colors cursor-pointer group relative ${
                !n.isRead ? "bg-orange-50/30" : ""
              }`}
            >
              {/* Unread pill */}
              {!n.isRead && (
                <span className="absolute left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-orange-400" />
              )}

              {/* Icon */}
              <div className="p-2.5 rounded-xl bg-gray-50 shrink-0 group-hover:bg-white transition-colors border border-gray-100">
                {getNotificationIcon(n.type)}
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-start justify-between gap-4">
                  <p
                    className={`text-sm leading-tight group-hover:text-[#0E3128] transition-colors truncate ${
                      !n.isRead
                        ? "font-extrabold text-gray-900"
                        : "font-semibold text-gray-700"
                    }`}
                  >
                    {n.title}
                  </p>
                  <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap shrink-0">
                    {getRelativeTime(n.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {n.body}
                </p>
                {/* Type badge */}
                <span className="inline-block mt-1 text-[10px] font-semibold uppercase tracking-wide text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                  {n.type.replace(/_/g, " ")}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1.5 ml-2 shrink-0">
                {!n.isRead && (
                  <button
                    onClick={(e) => handleMarkOneRead(e, n.id)}
                    className="p-1.5 hover:bg-emerald-50 text-gray-300 hover:text-emerald-600 rounded-lg transition-colors cursor-pointer"
                    title="Mark as read"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={(e) => handleDelete(e, n.id)}
                  className="p-1.5 hover:bg-red-50 text-gray-300 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 space-y-4 bg-white border border-gray-100 rounded-2xl shadow-sm">
          <div className="p-5 bg-gray-50 rounded-full">
            <Inbox className="w-10 h-10 text-gray-300" />
          </div>
          <div className="text-center space-y-1">
            <p className="text-sm font-bold text-gray-800">
              No notifications found
            </p>
            <p className="text-xs text-gray-400">
              {activeTab === "unread"
                ? "You have no unread notifications."
                : activeTab === "read"
                ? "You have no read notifications."
                : "You're all caught up!"}
            </p>
          </div>
        </div>
      )}

      {/* ── Pagination ──────────────────────────────────────────────────────── */}
      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1 || isFetching}
            className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer text-gray-700 bg-white"
          >
            ← Previous
          </button>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: Math.min(meta.totalPages, 7) }, (_, i) => {
              const p = i + 1;
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                    page === p
                      ? "bg-[#0E3128] text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {p}
                </button>
              );
            })}
            {meta.totalPages > 7 && (
              <span className="text-gray-400 text-sm px-1">...</span>
            )}
          </div>
          <button
            onClick={() => setPage((p) => Math.min(p + 1, meta.totalPages))}
            disabled={page === meta.totalPages || isFetching}
            className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer text-gray-700 bg-white"
          >
            Next →
          </button>
        </div>
      )}

      {/* Row count */}
      {meta && (
        <p className="text-xs text-center text-gray-400 font-medium">
          Showing{" "}
          {Math.min((page - 1) * ITEMS_PER_PAGE + 1, meta.total)}–
          {Math.min(page * ITEMS_PER_PAGE, meta.total)} of {meta.total}{" "}
          notifications
        </p>
      )}
    </div>
  );
};

export default AllNotificationsPage;
