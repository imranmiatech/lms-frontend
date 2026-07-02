import { useEffect } from "react";
import { useSocket } from "../context/SocketContext";
import { useAppDispatch } from "../redux/hooks/redux-hook";
import { notificationApi } from "../redux/features/TeacherDashApi/notification/notificationApi";
import type { Notification } from "../redux/features/TeacherDashApi/notification/notificationTypes";
import toast from "react-hot-toast"; // Assuming you use react-hot-toast, you can change this if needed

export const useNotificationSocket = () => {
  const { notifSocket, isNotifConnected } = useSocket();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!notifSocket || !isNotifConnected) return;

    // Helper to update specific cache entries
    const updateNotificationsCache = (updater: (draft: any) => void) => {
      // The Header component fetches notifications with { page: 1, limit: 10 }
      dispatch(
        notificationApi.util.updateQueryData(
          "getNotifications",
          { page: 1, limit: 10 },
          updater
        )
      );
    };

    const handleNewNotification = (notification: Notification) => {
      // 1. Update Notification List (prepend)
      updateNotificationsCache((draft) => {
        // Check for duplicates
        const exists = draft.data.some((n: Notification) => n.id === notification.id);
        if (!exists) {
          draft.data.unshift(notification);
          if (draft.meta) {
            draft.meta.total += 1;
            draft.meta.unreadCount += 1;
          }
        }
      });

      // 2. Update Unread Count Badge directly (just in case the getUnreadCount query is separate)
      dispatch(
        notificationApi.util.updateQueryData("getUnreadCount", undefined, (draft) => {
          if (draft && draft.data) {
            draft.data.unreadCount += 1;
          }
        })
      );

      // 3. Show Toast
      toast.success(`New Notification: ${notification.title}`);
    };

    const handleUnreadCount = ({ unreadCount }: { unreadCount: number }) => {
      dispatch(
        notificationApi.util.updateQueryData("getUnreadCount", undefined, (draft) => {
          if (draft && draft.data) {
            draft.data.unreadCount = unreadCount;
          }
        })
      );
    };

    const handleReadNotification = (notification: Notification) => {
      updateNotificationsCache((draft) => {
        const item = draft.data.find((n: Notification) => n.id === notification.id);
        if (item) {
          item.isRead = true;
        }
      });
    };

    const handleReadAll = () => {
      updateNotificationsCache((draft) => {
        draft.data.forEach((n: Notification) => {
          n.isRead = true;
        });
      });
      dispatch(
        notificationApi.util.updateQueryData("getUnreadCount", undefined, (draft) => {
          if (draft && draft.data) {
            draft.data.unreadCount = 0;
          }
        })
      );
    };

    const handleDelete = ({ notificationId }: { notificationId: string }) => {
      updateNotificationsCache((draft) => {
        draft.data = draft.data.filter((n: Notification) => n.id !== notificationId);
        if (draft.meta) {
          draft.meta.total = Math.max(0, draft.meta.total - 1);
        }
      });
    };

    const handleDeleteAll = () => {
      updateNotificationsCache((draft) => {
        draft.data = [];
        if (draft.meta) {
          draft.meta.total = 0;
          draft.meta.unreadCount = 0;
        }
      });
      dispatch(
        notificationApi.util.updateQueryData("getUnreadCount", undefined, (draft) => {
          if (draft && draft.data) {
            draft.data.unreadCount = 0;
          }
        })
      );
    };

    // Listeners
    notifSocket.on("notification:new", handleNewNotification);
    notifSocket.on("notification:unread-count", handleUnreadCount);
    notifSocket.on("notification:read", handleReadNotification);
    notifSocket.on("notification:read-all", handleReadAll);
    notifSocket.on("notification:deleted", handleDelete);
    notifSocket.on("notification:deleted-all", handleDeleteAll);

    // Cleanup
    return () => {
      notifSocket.off("notification:new", handleNewNotification);
      notifSocket.off("notification:unread-count", handleUnreadCount);
      notifSocket.off("notification:read", handleReadNotification);
      notifSocket.off("notification:read-all", handleReadAll);
      notifSocket.off("notification:deleted", handleDelete);
      notifSocket.off("notification:deleted-all", handleDeleteAll);
    };
  }, [notifSocket, isNotifConnected, dispatch]);
};
