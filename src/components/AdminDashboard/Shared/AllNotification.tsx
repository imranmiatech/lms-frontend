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
  Inbox,
} from "lucide-react";
import {
  useGetNotificationsQuery,
  useMarkAllAsReadMutation,
  useMarkAsReadMutation,
  useDeleteNotificationMutation,
} from "@/redux/features/admin/adminNotification/adminNotificationApi";
import { formatDistanceToNow } from "date-fns";
import toast from "react-hot-toast";

const AllNotification: React.FC = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [activeTab, setActiveTab] = useState<"all" | "unread" | "read">("all");

  const {
    data: responseData,
    isLoading,
    isFetching,
    error,
  } = useGetNotificationsQuery({
    page,
    limit: 10,
  });

  console.log("responseData", responseData);
  console.log("isLoading", isLoading);
  console.log("isFetching", isFetching);
  console.log("error", error);

  React.useEffect(() => {
    if (error) {
      console.error("AllNotification Query Error:", error);
    }
  }, [error]);

  const [markAllAsRead, { isLoading: isMarkingAll }] =
    useMarkAllAsReadMutation();
  const [markAsRead] = useMarkAsReadMutation();
  const [deleteNotification] = useDeleteNotificationMutation();

  const getRelativeTime = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return dateString;
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "COURSE_UPDATE":
        return <BookOpen className="w-5 h-5 text-emerald-600" />;
      case "MESSAGE":
        return <MessageSquare className="w-5 h-5 text-blue-600" />;
      case "ALERT":
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Bell className="w-5 h-5 text-amber-600" />;
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllAsRead().unwrap();
      toast.success("All notifications marked as read");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to mark notifications as read");
    }
  };

  const handleMarkSingleRead = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    try {
      await markAsRead(id).unwrap();
      toast.success("Notification marked as read");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update notification");
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    try {
      await deleteNotification(id).unwrap();
      toast.success("Notification deleted successfully");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to delete notification");
    }
  };

  const handleNotificationClick = async (notification: any) => {
    if (!notification.isRead) {
      try {
        await markAsRead(notification.id).unwrap();
      } catch (err) {
        console.error("Failed to mark as read", err);
      }
    }
    if (notification.targetUrl) {
      navigate(notification.targetUrl);
    }
  };

  const notificationsList = responseData?.data || [];
  const meta = responseData?.meta;

  // Pagination calculations
  const totalItems = meta?.total ?? 0;
  const totalPages = meta?.totalPages ?? 1;
  const displayStart = totalItems > 0 ? (page - 1) * 10 + 1 : 0;
  const displayEnd = Math.min(page * 10, totalItems);
  const showingLabel = `Showing ${displayStart} to ${displayEnd} of ${totalItems} notifications`;

  const filteredNotifications = notificationsList.filter((n) => {
    if (activeTab === "unread") return !n.isRead;
    if (activeTab === "read") return n.isRead;
    return true;
  });

  return (
    <div className="space-y-6 w-full mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-100 pb-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer text-gray-500 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl sm:text-[32px] font-medium leading-[140%] text-[#121417] font-[Inter] break-words w-full">
              Notifications
            </h1>
            <p className="text-sm text-gray-500">
              Manage all platform activities and updates
            </p>
          </div>
        </div>

        {notificationsList.some((n) => !n.isRead) && (
          <button
            onClick={handleMarkAllRead}
            disabled={isMarkingAll}
            className="flex items-center justify-center gap-2 bg-[#052318] hover:bg-[#093524] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer disabled:opacity-50"
          >
            {isMarkingAll ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Check className="w-4 h-4" />
            )}
            Mark all as read
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2.5 border-b-2 font-medium text-sm transition-colors cursor-pointer ${
            activeTab === "all"
              ? "border-[#052318] text-[#052318] font-bold"
              : "border-transparent text-gray-500 hover:text-gray-950"
          }`}
        >
          All ({notificationsList.length})
        </button>
        <button
          onClick={() => setActiveTab("unread")}
          className={`px-4 py-2.5 border-b-2 font-medium text-sm transition-colors cursor-pointer ${
            activeTab === "unread"
              ? "border-[#052318] text-[#052318] font-bold"
              : "border-transparent text-gray-500 hover:text-gray-950"
          }`}
        >
          Unread ({notificationsList.filter((n) => !n.isRead).length})
        </button>
        <button
          onClick={() => setActiveTab("read")}
          className={`px-4 py-2.5 border-b-2 font-medium text-sm transition-colors cursor-pointer ${
            activeTab === "read"
              ? "border-[#052318] text-[#052318] font-bold"
              : "border-transparent text-gray-500 hover:text-gray-950"
          }`}
        >
          Read ({notificationsList.filter((n) => n.isRead).length})
        </button>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-3 bg-white border border-gray-100 rounded-2xl shadow-sm">
          <Loader2 className="w-8 h-8 text-[#052318] animate-spin" />
          <p className="text-sm text-gray-500 font-medium">
            Loading notifications...
          </p>
        </div>
      ) : filteredNotifications.length > 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm divide-y divide-gray-50 overflow-hidden">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => handleNotificationClick(notification)}
              className={`p-5 flex items-start gap-4 hover:bg-gray-50 transition-colors cursor-pointer group relative ${
                !notification.isRead ? "bg-emerald-50/20" : ""
              }`}
            >
              {/* Unread Indicator */}
              {!notification.isRead && (
                <span className="absolute left-1.5 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-500" />
              )}

              {/* Icon Container */}
              <div className="p-2.5 rounded-xl bg-gray-50 shrink-0 group-hover:bg-white transition-colors">
                {getNotificationIcon(notification.type)}
              </div>

              {/* Text Context */}
              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-start justify-between gap-4">
                  <p
                    className={`text-sm font-bold text-gray-900 leading-tight group-hover:text-[#0E3128] transition-colors truncate ${
                      !notification.isRead ? "font-extrabold" : ""
                    }`}
                  >
                    {notification.title}
                  </p>
                  <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap shrink-0">
                    {getRelativeTime(notification.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed font-sans">
                  {notification.body}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1.5 ml-2">
                {!notification.isRead && (
                  <button
                    onClick={(e) => handleMarkSingleRead(e, notification.id)}
                    className="p-1.5 hover:bg-emerald-50 text-gray-400 hover:text-emerald-600 rounded-lg transition-colors cursor-pointer"
                    title="Mark as read"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={(e) => handleDelete(e, notification.id)}
                  className="p-1.5 hover:bg-red-50 text-gray-400 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 space-y-4 bg-white border border-gray-100 rounded-2xl shadow-sm">
          <div className="p-4 bg-gray-50 rounded-full">
            <Inbox className="w-10 h-10 text-gray-400" />
          </div>
          <div className="text-center space-y-1">
            <p className="text-sm font-bold text-gray-900">
              No notifications found
            </p>
            <p className="text-xs text-gray-500">
              You're all caught up with your platform alerts!
            </p>
          </div>
        </div>
      )}

      {/* Pagination */}
      {!isLoading && !error && totalItems > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 bg-white border border-gray-100 rounded-xl p-4 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
          <span className="text-sm text-gray-500 font-sans">
            {showingLabel}
          </span>

          <div className="flex items-center gap-2">
            {/* Previous Page Button */}
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
              className="border border-[#D0D5DD] px-3.5 py-1.5 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            {/* Number Buttons */}
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNum = idx + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`w-9 h-9 rounded-lg text-sm font-semibold flex items-center justify-center transition-all cursor-pointer ${
                    page === pageNum
                      ? "bg-[#052318] text-white"
                      : "border border-[#D0D5DD] text-gray-700 bg-white hover:bg-gray-50"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            {/* Next Page Button */}
            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
              className="border border-[#D0D5DD] px-3.5 py-1.5 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllNotification;
