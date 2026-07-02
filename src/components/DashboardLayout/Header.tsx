// components/shared/Header.tsx

import {
  Bell,
  Menu,
  Trash2,
  CheckCheck,
  User,
  Settings,
  LogOut,
} from "lucide-react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch } from "react-redux";
import { logOut } from "@/redux/features/auth/authSlice";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import Sidebar, { SidebarLink } from "./Sidebar";
import {
  useGetNotificationsQuery,
  useGetUnreadCountQuery,
  useMarkAllAsReadMutation,
  useMarkOneAsReadMutation,
  useDeleteNotificationMutation,
} from "../../redux/features/TeacherDashApi/notification/notificationApi";
import type { Notification } from "../../redux/features/TeacherDashApi/notification/notificationTypes";
import { useNotificationSocket } from "../../hooks/useNotificationSocket";

export interface HeaderProps {
  title?: string;
  role?: "teacher" | "student";
  user: {
    name: string;
    role: string;
    image?: string;
  };
  links: SidebarLink[];
  themeClass?: string;
}

function toReadableLabel(segment: string): string {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function useBreadcrumb(links: SidebarLink[]): string {
  const location = useLocation();
  const pathname = location.pathname;

  const activeLink = links.find(
    (link) => pathname === link.path || pathname.startsWith(link.path + "/"),
  );

  if (!activeLink) {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length === 0) return "Dashboard";
    if (segments.length === 1) return toReadableLabel(segments[0]);
    return `${toReadableLabel(segments[0])} / ${toReadableLabel(segments[segments.length - 1])}`;
  }

  const parentLabel = activeLink.label;
  const remainingPath = pathname.slice(activeLink.path.length);
  const childSegments = remainingPath.split("/").filter(Boolean);

  if (childSegments.length === 0) return `${parentLabel} / Overview`;
  const childLabel = toReadableLabel(childSegments[childSegments.length - 1]);
  return `${parentLabel} / ${childLabel}`;
}

function relativeTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

interface NotificationItemProps {
  notification: Notification;
  onRead: (id: string) => void;
  onDelete: (id: string) => void;
}

function NotificationItem({
  notification,
  onRead,
  onDelete,
}: NotificationItemProps) {
  const { id, title, body, isRead, createdAt, targetUrl } = notification;

  const handleClick = () => {
    if (!isRead) onRead(id);
    if (targetUrl) window.location.href = targetUrl;
  };

  return (
    <div
      className={`px-5 py-4 border-b border-gray-50 last:border-0 transition-all group cursor-pointer ${
        isRead ? "bg-white" : "bg-orange-50/40"
      }`}
      onClick={handleClick}
    >
      <div className="flex justify-between items-start mb-1 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {!isRead && (
            <span className="w-2 h-2 rounded-full bg-orange-400 shrink-0" />
          )}
          <p
            className={`text-[13px] font-bold truncate group-hover:text-orange-500 transition-colors ${
              isRead ? "text-gray-600" : "text-gray-900"
            }`}
          >
            {title}
          </p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <span className="text-[10px] text-gray-400 font-medium">
            {relativeTime(createdAt)}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(id);
            }}
            className="p-1 rounded text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
            title="Delete"
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>
      <p className="text-[12px] text-gray-500 leading-relaxed pl-4">{body}</p>
    </div>
  );
}

function NotificationSkeleton() {
  return (
    <div className="px-5 py-4 border-b border-gray-50 animate-pulse">
      <div className="flex justify-between mb-2">
        <div className="h-3 bg-gray-200 rounded w-32" />
        <div className="h-3 bg-gray-200 rounded w-10" />
      </div>
      <div className="h-3 bg-gray-100 rounded w-52 mt-1" />
    </div>
  );
}

export default function Header({
  title,
  user,
  links,
  role = "teacher",
  themeClass = "theme-student",
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, right: 0 });
  const [profileDropdownPos, setProfileDropdownPos] = useState({
    top: 0,
    right: 0,
  });
  const [visibleCount, setVisibleCount] = useState(5);

  const bellBtnRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const profileBtnRef = useRef<HTMLButtonElement>(null);
  const profileDropdownRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const breadcrumb = useBreadcrumb(links);
  const displayTitle = title ?? breadcrumb;

  // ─── Activate Real-time Notification Socket ───
  useNotificationSocket();

  const {
    data: notificationsData,
    isLoading,
    isFetching,
  } = useGetNotificationsQuery(
    { page: 1, limit: 10 },
    { skip: !showNotifications },
  );

  const { data: unreadData } = useGetUnreadCountQuery();

  const [markAllAsRead] = useMarkAllAsReadMutation();
  const [markOneAsRead] = useMarkOneAsReadMutation();
  const [deleteNotification] = useDeleteNotificationMutation();

  const notifications: Notification[] = notificationsData?.data ?? [];
  const totalNotifications = notificationsData?.meta?.total ?? 0;
  const unreadCount = unreadData?.data?.unreadCount ?? 0;

  const visibleNotifications = notifications.slice(0, visibleCount);
  const hasMore = visibleCount < notifications.length;
  const hasViewAll = totalNotifications > 10;
  const allNotificationsPath = `/${role}/all-notifications`;

  // Settings path per role
  const settingsPath =
    role === "teacher" ? "/teacher/settings" : "/student/settings";

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        bellBtnRef.current &&
        !bellBtnRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(event.target as Node) &&
        profileBtnRef.current &&
        !profileBtnRef.current.contains(event.target as Node)
      ) {
        setShowProfileDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleBellClick = () => {
    if (!showNotifications && bellBtnRef.current) {
      const rect = bellBtnRef.current.getBoundingClientRect();
      setDropdownPos({
        top: rect.bottom + 12,
        right: window.innerWidth - rect.right,
      });
    }
    if (!showNotifications) setVisibleCount(5);
    setShowNotifications((prev) => !prev);
  };

  const handleProfileClick = () => {
    if (!showProfileDropdown && profileBtnRef.current) {
      const rect = profileBtnRef.current.getBoundingClientRect();
      setProfileDropdownPos({
        top: rect.bottom + 12,
        right: window.innerWidth - rect.right,
      });
    }
    setShowProfileDropdown((prev) => !prev);
  };

  const handleListScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
    if (nearBottom && hasMore) setVisibleCount(10);
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllAsRead().unwrap();
    } catch (err) {
      console.error("Failed to mark all as read:", err);
    }
  };

  const handleMarkOneRead = async (id: string) => {
    try {
      await markOneAsRead(id).unwrap();
    } catch (err) {
      console.error("Failed to mark notification as read:", err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteNotification(id).unwrap();
    } catch (err) {
      console.error("Failed to delete notification:", err);
    }
  };

  const handleLogout = () => {
    try {
      dispatch(logOut());
      localStorage.removeItem("persist:auth");
    } catch (error) {
      console.error("Logout error:", error);
    }
    setShowProfileDropdown(false);
    navigate("/");
  };


  return (
    <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-5 sm:px-8 sticky top-0 z-[100] shrink-0">
      <div className="flex items-center gap-4">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button className="md:hidden p-2 -ml-2 text-gray-500 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <Menu size={24} />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className={`p-0 w-[280px] ${themeClass}`}>
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <Sidebar
              links={links}
              user={user}
              className="flex border-r-0"
              onLinkClick={() => setOpen(false)}
            />
          </SheetContent>
        </Sheet>

        <h1 className="text-xl font-bold text-[#0E3128] hidden md:block">
          {displayTitle}
        </h1>
      </div>

      <div className="flex items-center gap-6">
        {/* ── Bell Button ── */}
        <button
          ref={bellBtnRef}
          onClick={handleBellClick}
          className="relative text-gray-500 hover:text-orange-400 transition-colors cursor-pointer p-1"
        >
          <Bell size={22} strokeWidth={2} />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-0.5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
              <span className="text-[9px] font-bold text-white leading-none">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            </span>
          )}
        </button>

        {/* ── Notifications Dropdown ── */}
        <AnimatePresence>
          {showNotifications && (
            <motion.div
              ref={dropdownRef}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              style={{
                position: "fixed",
                top: dropdownPos.top,
                right:
                  window.innerWidth < 640 ? "16px" : `${dropdownPos.right}px`,
                zIndex: 9999,
              }}
              className="w-[calc(100vw-32px)] sm:w-80 md:w-96 bg-white border border-gray-100 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[15px] text-gray-800">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <span className="text-[10px] font-bold text-white bg-orange-400 rounded-full px-1.5 py-0.5 leading-none">
                      {unreadCount}
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllRead}
                    className="flex items-center gap-1 text-[12px] text-blue-600 font-bold cursor-pointer hover:underline"
                  >
                    <CheckCheck size={13} />
                    Mark all read
                  </button>
                )}
              </div>

              <div
                ref={listRef}
                onScroll={handleListScroll}
                className="max-h-[380px] overflow-y-auto custom-scrollbar"
              >
                {isLoading || isFetching ? (
                  <>
                    <NotificationSkeleton />
                    <NotificationSkeleton />
                    <NotificationSkeleton />
                  </>
                ) : visibleNotifications.length > 0 ? (
                  <>
                    {visibleNotifications.map((n) => (
                      <NotificationItem
                        key={n.id}
                        notification={n}
                        onRead={handleMarkOneRead}
                        onDelete={handleDelete}
                      />
                    ))}
                    {hasMore && (
                      <div className="py-3 text-center">
                        <p className="text-[11px] text-gray-400 font-medium animate-bounce">
                          ↓ Scroll for more
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="py-12 text-center">
                    <Bell
                      size={28}
                      className="mx-auto mb-3 text-gray-200"
                      strokeWidth={1.5}
                    />
                    <p className="text-sm text-gray-400 font-medium">
                      You're all caught up!
                    </p>
                    <p className="text-xs text-gray-300 mt-1">
                      No new notifications
                    </p>
                  </div>
                )}
              </div>

              <div className="p-3 border-t border-gray-50 text-center">
                {hasViewAll ? (
                  <button
                    onClick={() => {
                      setShowNotifications(false);
                      navigate(allNotificationsPath);
                    }}
                    className="text-[13px] font-bold text-orange-500 hover:text-orange-600 cursor-pointer transition-colors w-full py-1 hover:underline"
                  >
                    View all activity →
                  </button>
                ) : (
                  <span className="text-[12px] text-gray-300 font-medium">
                    {notifications.length === 0
                      ? "No notifications"
                      : `Showing all ${notifications.length} notification${notifications.length > 1 ? "s" : ""}`}
                  </span>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Profile Button ── */}
        <button
          ref={profileBtnRef}
          onClick={handleProfileClick}
          className="flex items-center gap-3 pl-6 border-l border-gray-200 cursor-pointer hover:opacity-80 transition-opacity focus:outline-none text-left"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <User size={20} />
              </div>
            )}
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-bold text-gray-900">{user.name}</span>
            <span className="text-[11px] text-gray-500 font-medium">
              {user.role}
            </span>
          </div>
        </button>

        {/* ── Profile Dropdown ── */}
        <AnimatePresence>
          {showProfileDropdown && (
            <motion.div
              ref={profileDropdownRef}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              style={{
                position: "fixed",
                top: profileDropdownPos.top,
                right:
                  window.innerWidth < 640
                    ? "16px"
                    : `${profileDropdownPos.right}px`,
                zIndex: 9999,
              }}
              className="w-[calc(100vw-32px)] sm:w-60 bg-white border border-gray-100 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden p-2 space-y-1"
            >
              {/* User info */}
              <div className="px-3 py-2 border-b border-gray-100 mb-1">
                {/* <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Signed in as
                </p> */}
                <p className="text-sm font-bold text-gray-800 truncate mt-0.5">
                  {user.name}
                </p>
                <p className="text-xs text-gray-500 capitalize">{user.role}</p>
              </div>

              {/* Settings */}
              <Link
                to={settingsPath}
                onClick={() => setShowProfileDropdown(false)}
                className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-[#EFF1F5] hover:text-[#0E3128] transition-all cursor-pointer group"
              >
                <Settings
                  size={18}
                  className="text-gray-400 group-hover:text-[#0E3128] transition-colors"
                />
                <span>Settings</span>
              </Link>

              {/* Sign Out */}
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all cursor-pointer group text-left"
              >
                <LogOut
                  size={18}
                  className="text-red-400 group-hover:text-red-600 transition-colors"
                />
                <span>Sign Out</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

// // components/shared/Header.tsx

// import { Bell, Menu, Trash2, CheckCheck, User } from "lucide-react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { useState, useRef, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Sheet,
//   SheetContent,
//   SheetTrigger,
//   SheetTitle,
// } from "@/components/ui/sheet";
// import Sidebar, { SidebarLink } from "./Sidebar";
// import {
//   useGetNotificationsQuery,
//   useGetUnreadCountQuery,
//   useMarkAllAsReadMutation,
//   useMarkOneAsReadMutation,
//   useDeleteNotificationMutation,
// } from "../../redux/features/TeacherDashApi/notification/notificationApi";
// import type { Notification } from "../../redux/features/TeacherDashApi/notification/notificationTypes";

// export interface HeaderProps {
//   title?: string;
//   role?: "teacher" | "student";
//   user: {
//     name: string;
//     role: string;
//     image?: string;
//   };
//   links: SidebarLink[];
//   themeClass?: string;
// }

// // ─── Helpers ──────────────────────────────────────────────────────────────────

// function toReadableLabel(segment: string): string {
//   return segment
//     .split("-")
//     .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//     .join(" ");
// }

// function useBreadcrumb(links: SidebarLink[]): string {
//   const location = useLocation();
//   const pathname = location.pathname;

//   const activeLink = links.find(
//     (link) => pathname === link.path || pathname.startsWith(link.path + "/"),
//   );

//   if (!activeLink) {
//     const segments = pathname.split("/").filter(Boolean);
//     if (segments.length === 0) return "Dashboard";
//     if (segments.length === 1) return toReadableLabel(segments[0]);
//     return `${toReadableLabel(segments[0])} / ${toReadableLabel(segments[segments.length - 1])}`;
//   }

//   const parentLabel = activeLink.label;
//   const remainingPath = pathname.slice(activeLink.path.length);
//   const childSegments = remainingPath.split("/").filter(Boolean);

//   if (childSegments.length === 0) return `${parentLabel} / Overview`;
//   const childLabel = toReadableLabel(childSegments[childSegments.length - 1]);
//   return `${parentLabel} / ${childLabel}`;
// }

// /** Turn ISO date string into a readable relative time */
// function relativeTime(dateStr: string): string {
//   const diff = Date.now() - new Date(dateStr).getTime();
//   const minutes = Math.floor(diff / 60_000);
//   if (minutes < 1) return "just now";
//   if (minutes < 60) return `${minutes}m ago`;
//   const hours = Math.floor(minutes / 60);
//   if (hours < 24) return `${hours}h ago`;
//   const days = Math.floor(hours / 24);
//   return `${days}d ago`;
// }

// // ─── Notification Item ────────────────────────────────────────────────────────

// interface NotificationItemProps {
//   notification: Notification;
//   onRead: (id: string) => void;
//   onDelete: (id: string) => void;
// }

// function NotificationItem({
//   notification,
//   onRead,
//   onDelete,
// }: NotificationItemProps) {
//   const { id, title, body, isRead, createdAt, targetUrl } = notification;

//   const handleClick = () => {
//     if (!isRead) onRead(id);
//     if (targetUrl) window.location.href = targetUrl;
//   };

//   return (
//     <div
//       className={`
//         px-5 py-4 border-b border-gray-50 last:border-0
//         transition-all group cursor-pointer
//         ${isRead ? "bg-white" : "bg-orange-50/40"}
//       `}
//       onClick={handleClick}
//     >
//       <div className="flex justify-between items-start mb-1 gap-2">
//         <div className="flex items-center gap-2 min-w-0">
//           {/* Unread dot */}
//           {!isRead && (
//             <span className="w-2 h-2 rounded-full bg-orange-400 shrink-0" />
//           )}
//           <p
//             className={`text-[13px] font-bold truncate group-hover:text-orange-500 transition-colors
//               ${isRead ? "text-gray-600" : "text-gray-900"}`}
//           >
//             {title}
//           </p>
//         </div>

//         <div className="flex items-center gap-1 shrink-0">
//           <span className="text-[10px] text-gray-400 font-medium">
//             {relativeTime(createdAt)}
//           </span>
//           {/* Delete button */}
//           <button
//             onClick={(e) => {
//               e.stopPropagation();
//               onDelete(id);
//             }}
//             className="p-1 rounded text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
//             title="Delete"
//           >
//             <Trash2 size={12} />
//           </button>
//         </div>
//       </div>

//       <p className="text-[12px] text-gray-500 leading-relaxed pl-4">{body}</p>
//     </div>
//   );
// }

// // ─── Skeleton Loader ──────────────────────────────────────────────────────────

// function NotificationSkeleton() {
//   return (
//     <div className="px-5 py-4 border-b border-gray-50 animate-pulse">
//       <div className="flex justify-between mb-2">
//         <div className="h-3 bg-gray-200 rounded w-32" />
//         <div className="h-3 bg-gray-200 rounded w-10" />
//       </div>
//       <div className="h-3 bg-gray-100 rounded w-52 mt-1" />
//     </div>
//   );
// }

// // ─── Header ───────────────────────────────────────────────────────────────────

// export default function Header({
//   title,
//   user,
//   links,
//   role = "teacher",
//   themeClass = "theme-student",
// }: HeaderProps) {
//   const [open, setOpen] = useState(false);
//   const [showNotifications, setShowNotifications] = useState(false);
//   const [dropdownPos, setDropdownPos] = useState({ top: 0, right: 0 });
//   const [visibleCount, setVisibleCount] = useState(5);

//   const bellBtnRef = useRef<HTMLButtonElement>(null);
//   const dropdownRef = useRef<HTMLDivElement>(null);
//   const listRef = useRef<HTMLDivElement>(null);

//   const navigate = useNavigate();
//   const breadcrumb = useBreadcrumb(links);
//   const displayTitle = title ?? breadcrumb;

//   // ─── API hooks ───────────────────────────────────────────────────────────────
//   const {
//     data: notificationsData,
//     isLoading,
//     isFetching,
//   } = useGetNotificationsQuery(
//     { page: 1, limit: 10 },
//     { skip: !showNotifications }, // only fetch when dropdown is open
//   );

//   const { data: unreadData } = useGetUnreadCountQuery(undefined, {
//     pollingInterval: 60_000, // poll every 60s for real-time badge
//   });

//   const [markAllAsRead] = useMarkAllAsReadMutation();
//   const [markOneAsRead] = useMarkOneAsReadMutation();
//   const [deleteNotification] = useDeleteNotificationMutation();

//   const notifications: Notification[] = notificationsData?.data ?? [];
//   const totalNotifications = notificationsData?.meta?.total ?? 0;
//   const unreadCount = unreadData?.data?.unreadCount ?? 0;

//   // Slice to visibleCount (5 initially, up to 10 via scroll)
//   const visibleNotifications = notifications.slice(0, visibleCount);
//   const hasMore = visibleCount < notifications.length;
//   const hasViewAll = totalNotifications > 10;
//   const allNotificationsPath = `/${role}/all-notifications`;

//   // ─── Close on outside click ───────────────────────────────────────────────
//   useEffect(() => {
//     function handleClickOutside(event: MouseEvent) {
//       if (
//         dropdownRef.current &&
//         !dropdownRef.current.contains(event.target as Node) &&
//         bellBtnRef.current &&
//         !bellBtnRef.current.contains(event.target as Node)
//       ) {
//         setShowNotifications(false);
//       }
//     }
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleBellClick = () => {
//     if (!showNotifications && bellBtnRef.current) {
//       const rect = bellBtnRef.current.getBoundingClientRect();
//       setDropdownPos({
//         top: rect.bottom + 12,
//         right: window.innerWidth - rect.right,
//       });
//     }
//     // reset visible count each time the dropdown is toggled open
//     if (!showNotifications) setVisibleCount(5);
//     setShowNotifications((prev) => !prev);
//   };

//   // ─── Scroll-to-load more handler ─────────────────────────────────────────
//   const handleListScroll = (e: React.UIEvent<HTMLDivElement>) => {
//     const el = e.currentTarget;
//     const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
//     if (nearBottom && hasMore) {
//       setVisibleCount(10); // reveal the next 5 (up to 10 total)
//     }
//   };

//   const handleMarkAllRead = async () => {
//     try {
//       await markAllAsRead().unwrap();
//     } catch (err) {
//       console.error("Failed to mark all as read:", err);
//     }
//   };

//   const handleMarkOneRead = async (id: string) => {
//     try {
//       await markOneAsRead(id).unwrap();
//     } catch (err) {
//       console.error("Failed to mark notification as read:", err);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     try {
//       await deleteNotification(id).unwrap();
//     } catch (err) {
//       console.error("Failed to delete notification:", err);
//     }
//   };

//   return (
//     <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-5 sm:px-8 sticky top-0 z-10 shrink-0">
//       <div className="flex items-center gap-4">
//         <Sheet open={open} onOpenChange={setOpen}>
//           <SheetTrigger asChild>
//             <button className="md:hidden p-2 -ml-2 text-gray-500 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
//               <Menu size={24} />
//             </button>
//           </SheetTrigger>
//           <SheetContent side="left" className={`p-0 w-[280px] ${themeClass}`}>
//             <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
//             <Sidebar
//               links={links}
//               user={user}
//               className="flex border-r-0"
//               onLinkClick={() => setOpen(false)}
//             />
//           </SheetContent>
//         </Sheet>

//         <h1 className="text-xl font-bold text-[#0E3128] hidden md:block">
//           {displayTitle}
//         </h1>
//       </div>

//       <div className="flex items-center gap-6">
//         {/* ── Bell Button ── */}
//         <button
//           ref={bellBtnRef}
//           onClick={handleBellClick}
//           className="relative text-gray-500 hover:text-orange-400 transition-colors cursor-pointer p-1"
//         >
//           <Bell size={22} strokeWidth={2} />
//           {unreadCount > 0 && (
//             <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-0.5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
//               <span className="text-[9px] font-bold text-white leading-none">
//                 {unreadCount > 99 ? "99+" : unreadCount}
//               </span>
//             </span>
//           )}
//         </button>

//         {/* ── Notifications Dropdown ── */}
//         <AnimatePresence>
//           {showNotifications && (
//             <motion.div
//               ref={dropdownRef}
//               initial={{ opacity: 0, y: 10, scale: 0.95 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               exit={{ opacity: 0, y: 10, scale: 0.95 }}
//               transition={{ duration: 0.15 }}
//               style={{
//                 position: "fixed",
//                 top: dropdownPos.top,
//                 right:
//                   window.innerWidth < 640 ? "16px" : `${dropdownPos.right}px`,
//                 zIndex: 9999,
//               }}
//               className="w-[calc(100vw-32px)] sm:w-80 md:w-96 bg-white border border-gray-100 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden"
//             >
//               {/* Header row */}
//               <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
//                 <div className="flex items-center gap-2">
//                   <span className="font-bold text-[15px] text-gray-800">
//                     Notifications
//                   </span>
//                   {unreadCount > 0 && (
//                     <span className="text-[10px] font-bold text-white bg-orange-400 rounded-full px-1.5 py-0.5 leading-none">
//                       {unreadCount}
//                     </span>
//                   )}
//                 </div>

//                 {unreadCount > 0 && (
//                   <button
//                     onClick={handleMarkAllRead}
//                     className="flex items-center gap-1 text-[12px] text-blue-600 font-bold cursor-pointer hover:underline"
//                   >
//                     <CheckCheck size={13} />
//                     Mark all read
//                   </button>
//                 )}
//               </div>

//               {/* Body */}
//               <div
//                 ref={listRef}
//                 onScroll={handleListScroll}
//                 className="max-h-[380px] overflow-y-auto custom-scrollbar"
//               >
//                 {isLoading || isFetching ? (
//                   <>
//                     <NotificationSkeleton />
//                     <NotificationSkeleton />
//                     <NotificationSkeleton />
//                   </>
//                 ) : visibleNotifications.length > 0 ? (
//                   <>
//                     {visibleNotifications.map((n) => (
//                       <NotificationItem
//                         key={n.id}
//                         notification={n}
//                         onRead={handleMarkOneRead}
//                         onDelete={handleDelete}
//                       />
//                     ))}
//                     {/* Scroll hint when more items exist */}
//                     {hasMore && (
//                       <div className="py-3 text-center">
//                         <p className="text-[11px] text-gray-400 font-medium animate-bounce">
//                           ↓ Scroll for more
//                         </p>
//                       </div>
//                     )}
//                   </>
//                 ) : (
//                   <div className="py-12 text-center">
//                     <Bell
//                       size={28}
//                       className="mx-auto mb-3 text-gray-200"
//                       strokeWidth={1.5}
//                     />
//                     <p className="text-sm text-gray-400 font-medium">
//                       You're all caught up!
//                     </p>
//                     <p className="text-xs text-gray-300 mt-1">
//                       No new notifications
//                     </p>
//                   </div>
//                 )}
//               </div>

//               {/* Footer */}
//               <div className="p-3 border-t border-gray-50 text-center">
//                 {hasViewAll ? (
//                   <button
//                     onClick={() => {
//                       setShowNotifications(false);
//                       navigate(allNotificationsPath);
//                     }}
//                     className="text-[13px] font-bold text-orange-500 hover:text-orange-600 cursor-pointer transition-colors w-full py-1 hover:underline"
//                   >
//                     View all activity →
//                   </button>
//                 ) : (
//                   <span className="text-[12px] text-gray-300 font-medium">
//                     {notifications.length === 0
//                       ? "No notifications"
//                       : `Showing all ${notifications.length} notification${notifications.length > 1 ? "s" : ""}`}
//                   </span>
//                 )}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* ── Profile ── */}
//         <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
//           <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
//             {user.image ? (
//               <img
//                 src={user.image}
//                 alt={user.name}
//                 className="w-full h-full object-cover"
//               />
//             ) : (
//               <div className="w-full h-full flex items-center justify-center text-gray-400">
//                 <User size={20} />
//               </div>
//             )}
//           </div>
//           <div className="hidden sm:flex flex-col">
//             <span className="text-sm font-bold text-gray-900">{user.name}</span>
//             <span className="text-[11px] text-gray-500 font-medium">
//               {user.role}
//             </span>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }
