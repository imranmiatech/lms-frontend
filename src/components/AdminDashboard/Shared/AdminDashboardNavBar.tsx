import { Bell, Menu, Settings, LogOut } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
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
import AdminSidebar, { SidebarLink } from "./AdminSidebar";
import { useGetMyProfileQuery } from "@/redux/features/auth/authApi";
import { 
  useGetNotificationsQuery, 
  useGetUnreadCountQuery, 
  useMarkAllAsReadMutation, 
  useMarkAsReadMutation 
} from "@/redux/features/admin/adminNotification/adminNotificationApi";
import { formatDistanceToNow } from "date-fns";
import toast from "react-hot-toast";

export interface HeaderProps {
  title?: string;
  user: {
    name: string;
    role: string;
    image?: string;
  };
  links: SidebarLink[];
  themeClass?: string;
}

/*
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

  if (childSegments.length === 0) {
    return `${parentLabel} / Overview`;
  }

  const childLabel = toReadableLabel(childSegments[childSegments.length - 1]);
  return `${parentLabel} / ${childLabel}`;
}
*/


const AdminDashboardNavBar = ({
  // title,
  user,
  links,
  themeClass = "theme-student",
}: HeaderProps) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();


  const { data: myProfile } = useGetMyProfileQuery();

  const userName = myProfile?.user?.fullName || user.name;
  const userRole = myProfile?.user?.role || user.role;
  const userImage = myProfile?.avatarUrl || user.image;

  const dynamicUser = {
    name: userName,
    role: userRole,
    image: userImage || undefined,
  };

  const { data: notificationsData, error: notificationsError } = useGetNotificationsQuery({ page: 1, limit: 5 });
  const { data: unreadCountData, error: unreadCountError } = useGetUnreadCountQuery();
  const [markAllAsRead] = useMarkAllAsReadMutation();
  const [markAsRead] = useMarkAsReadMutation();

  const unreadCount = unreadCountData?.data?.unreadCount || 0;
  const notificationsList = notificationsData?.data || [];

  useEffect(() => {
    if (notificationsError) {
      console.error("Notifications API Error:", notificationsError);
    }
    if (unreadCountError) {
      console.error("Unread Count API Error:", unreadCountError);
    }
    console.log("Notifications API Response:", notificationsData);
    console.log("Unread Count API Response:", unreadCountData);
  }, [notificationsData, notificationsError, unreadCountData, unreadCountError]);
  

  const [open, setOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, right: 0 });
  const [profileDropdownPos, setProfileDropdownPos] = useState({ top: 0, right: 0 });

  const bellBtnRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const profileBtnRef = useRef<HTMLButtonElement>(null);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  // const breadcrumb = useBreadcrumb(links);
  // const displayTitle = title ?? breadcrumb;

  const handleLogout = () => {
    dispatch(logOut());
    setShowProfileDropdown(false);
    navigate("/");
  };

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

  return (
    <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-5 sm:px-8 sticky top-0 z-10 shrink-0">
      <div className="flex items-center gap-4">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button className="md:hidden p-2 -ml-2 text-gray-500 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
              <Menu size={24} />
            </button>
          </SheetTrigger>
          <SheetContent side="left" className={`p-0 w-[280px] ${themeClass}`}>
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <AdminSidebar
              links={links}
              user={dynamicUser}
              className="flex border-r-0"
              onLinkClick={() => setOpen(false)}
            />
          </SheetContent>
        </Sheet>

        {/* <h1 className="text-xl font-bold text-[#0E3128] hidden md:block">
          {displayTitle}
        </h1> */}
      </div>

      <div className="flex items-center gap-6">
        {/* Notification Bell */}
        <button
          ref={bellBtnRef}
          onClick={() => {
            if (!showNotifications && bellBtnRef.current) {
              const rect = bellBtnRef.current.getBoundingClientRect();
              setDropdownPos({
                top: rect.bottom + 12,
                right: window.innerWidth - rect.right,
              });
            }
            setShowNotifications((prev) => !prev);
          }}
          className="relative text-gray-500 hover:text-orange-400 transition-colors cursor-pointer p-1"
        >
          <Bell size={22} strokeWidth={2} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse" />
          )}
        </button>

        {/* --- Animated & Responsive Notifications Dropdown --- */}
        <AnimatePresence>
          {showNotifications && (
            <motion.div
              ref={dropdownRef}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              style={{
                position: "fixed",
                top: dropdownPos.top,

                right:
                  window.innerWidth < 640 ? "16px" : `${dropdownPos.right}px`,
                zIndex: 9999,
              }}
              className="w-[calc(100vw-32px)] sm:w-80 md:w-96 bg-white border border-gray-100 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
                <span className="font-bold text-[15px] text-gray-800 italic">
                  Notifications
                </span>
                {notificationsList.some(n => !n.isRead) && (
                  <button 
                    onClick={async () => {
                      try {
                        await markAllAsRead().unwrap();
                        toast.success("All notifications marked as read");
                      } catch (err: any) {
                        toast.error(err?.data?.message || "Failed to mark notifications as read");
                      }
                    }}
                    className="text-[12px] text-blue-600 font-bold cursor-pointer hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-[380px] overflow-y-auto custom-scrollbar">
                {notificationsList.length > 0 ? (
                  notificationsList.map((n) => (
                    <div
                      key={n.id}
                      onClick={async () => {
                        if (!n.isRead) {
                          try {
                            await markAsRead(n.id).unwrap();
                          } catch (err) {
                            console.error("Failed to mark as read", err);
                          }
                        }
                        setShowNotifications(false);
                        if (n.targetUrl) {
                          navigate(n.targetUrl);
                        }
                      }}
                      className={`px-5 py-4 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0 transition-all group relative ${
                        !n.isRead ? "bg-emerald-50/10" : ""
                      }`}
                    >
                      {!n.isRead && (
                        <span className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      )}
                      <div className="flex justify-between items-start mb-1 pl-1">
                        <p className={`text-[13px] font-bold text-gray-900 group-hover:text-orange-500 transition-colors ${
                          !n.isRead ? "font-extrabold" : ""
                        }`}>
                          {n.title}
                        </p>
                        <p className="text-[10px] text-gray-400 font-medium whitespace-nowrap ml-2">
                          {(() => {
                            try {
                              return formatDistanceToNow(new Date(n.createdAt), { addSuffix: true });
                            } catch {
                              return "";
                            }
                          })()}
                        </p>
                      </div>
                      <p className="text-[12px] text-gray-500 leading-relaxed pl-1">
                        {n.body}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="py-10 text-center text-gray-400 text-sm">
                    No new notifications
                  </div>
                )}
              </div>

              <div className="p-3 border-t border-gray-50 text-center">
                <Link
                  to="/admin-dashboard/all-notifications"
                  onClick={() => setShowNotifications(false)}
                  className="block text-[13px] font-bold text-gray-500 hover:text-gray-800 cursor-pointer transition-colors w-full py-1"
                >
                  View all activity
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- Animated Profile Dropdown --- */}
        <AnimatePresence>
          {showProfileDropdown && (
            <motion.div
              ref={profileDropdownRef}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              style={{
                position: "fixed",
                top: profileDropdownPos.top,
                right:
                  window.innerWidth < 640 ? "16px" : `${profileDropdownPos.right}px`,
                zIndex: 9999,
              }}
              className="w-[calc(100vw-32px)] sm:w-60 bg-white border border-gray-100 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden p-2 space-y-1"
            >
              <div className="px-3 py-2 border-b border-gray-50 mb-1">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Signed in as</p>
                <p className="text-sm font-bold text-gray-800 truncate mt-0.5">{dynamicUser.name}</p>
                <p className="text-xs text-gray-500 capitalize">{dynamicUser.role}</p>
              </div>

              <Link
                to="/admin-dashboard/settings"
                onClick={() => setShowProfileDropdown(false)}
                className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-[#EFF1F5] hover:text-[#0E3128] transition-all cursor-pointer group"
              >
                <Settings size={18} className="text-gray-400 group-hover:text-[#0E3128] transition-colors" />
                <span>Settings</span>
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all cursor-pointer group text-left"
              >
                <LogOut size={18} className="text-red-400 group-hover:text-red-600 transition-colors" />
                <span>Sign Out</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Profile Info Button Trigger */}
        <button
          ref={profileBtnRef}
          onClick={() => {
            if (!showProfileDropdown && profileBtnRef.current) {
              const rect = profileBtnRef.current.getBoundingClientRect();
              setProfileDropdownPos({
                top: rect.bottom + 12,
                right: window.innerWidth - rect.right,
              });
            }
            setShowProfileDropdown((prev) => !prev);
          }}
          className="flex items-center gap-3 pl-6 border-l border-gray-200 cursor-pointer hover:opacity-80 transition-opacity focus:outline-none text-left"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
            {dynamicUser.image ? (
              <img
                src={dynamicUser.image}
                alt={dynamicUser.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-lg font-bold">
                {dynamicUser.name?.charAt(0) || "?"}
              </div>
            )}
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-bold text-gray-900">{dynamicUser.name}</span>
            <span className="text-[11px] text-gray-500 font-medium">
              {dynamicUser.role}
            </span>
          </div>
        </button>
      </div>
    </header>
  );
};

export default AdminDashboardNavBar;

// import { Menu } from "lucide-react";
// import { Button } from "@/components/ui/button";

// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import user from "@/assets/icons/user.svg";
// import { Link } from "react-router-dom";

// export interface NavbarProps {
//   onMobileMenuToggle: () => void;
//   notificationCount?: number;
//   userName?: string;
//   isSidebarOpen: boolean;
// }

// const AdminDashboardNavBar: React.FC<NavbarProps> = ({
//   onMobileMenuToggle,

//   userName = "Gemini Chachi",
//   isSidebarOpen,
// }) => {
//   return (
//     <div className="bg-[#EBE8E3] border-b border-[#C9C6C3]">
//       <header
//         className={`flex items-center justify-between h-16 px-4 md:px-8 mb-2 ${
//           isSidebarOpen ? "max-w-[1400px] mx-auto" : ""
//         }`}
//       >
//         {/* Left Section */}
//         <div className="flex items-center space-x-4">
//           {/* Mobile Menu */}
//           <Button
//             variant="ghost"
//             size="icon"
//             className="lg:hidden text-black cursor-pointer"
//             onClick={onMobileMenuToggle}
//           >
//             <Menu className="w-6 h-6" />
//           </Button>

//           {/* Logo + Dashboard text */}
//           <div className="flex items-center space-x-2 pl-0 md:pl-2 lg:pl-70">
//             <div className="flex flex-col leading-tight">
//               <span className="text-xs text-black">Dashboard</span>
//               <span className="text-sm md:text-base font-medium text-black">
//                 HELLO, {userName}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Right Section */}
//         <div className="flex items-center space-x-4">
//           {/* Dashboard Icon */}

//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="text-white cursor-pointer"
//               >
//                 <img src={user} alt="User" className="w-6 h-6 rounded-full" />
//               </Button>
//             </DropdownMenuTrigger>

//             <DropdownMenuContent
//               align="end"
//               className="bg-[#346778] text-white w-60 shadow-2xl rounded-3xl border border-[#3A5CFF]/40 backdrop-blur-md overflow-hidden animate-fadeIn"
//             >
//               <Link to="/admin-dashboard/settings">
//                 <DropdownMenuItem className="flex items-center gap-3 px-4 py-2 rounded-3xl hover:bg-[#FEF7ED] hover:text-black transition-colors cursor-pointer">
//                   {/* <IoMdSettings className="text-white hover:text-black transition-colors duration-300 cursor-pointer" /> */}
//                   <span className="font-medium">Settings</span>
//                 </DropdownMenuItem>
//               </Link>

//               <DropdownMenuItem className="flex items-center gap-3 px-4 py-2 rounded-3xl hover:bg-[#FEF7ED] hover:text-black transition-colors cursor-pointer">
//                 {/* <RiFileList3Fill className="text-white hover:text-black" /> */}
//                 <span className="font-medium">Terms & Conditions</span>
//               </DropdownMenuItem>

//               <DropdownMenuItem className="flex items-center gap-3 px-4 py-2 rounded-3xl hover:bg-[#FEF7ED] hover:text-black transition-colors cursor-pointer">
//                 {/* <MdPrivacyTip className="text-white hover:text-black" /> */}
//                 <span className="font-medium">Privacy Policy</span>
//               </DropdownMenuItem>

//               <DropdownMenuItem className="flex items-center gap-3 px-4 py-2 rounded-3xl hover:bg-red-600 hover:text-black transition-colors cursor-pointer">
//                 {/* <RiLogoutBoxRLine className="text-red-500" /> */}
//                 <span className="font-medium">Sign Out</span>
//               </DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>
//         </div>
//       </header>
//     </div>
//   );
// };

// export default AdminDashboardNavBar;
