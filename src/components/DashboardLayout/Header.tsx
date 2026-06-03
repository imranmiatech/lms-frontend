import { Bell, Menu } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import Sidebar, { SidebarLink } from "./Sidebar";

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

const notifications = [
  {
    id: 1,
    title: "New Enrollment",
    message: "A new student joined your course.",
    time: "2m ago",
  },
  {
    id: 2,
    title: "Payment Received",
    message: "You received $50.00 from a student.",
    time: "1h ago",
  },
  {
    id: 3,
    title: "System Update",
    message: "Scheduled maintenance at 12 AM.",
    time: "5h ago",
  },
  {
    id: 4,
    title: "New Message",
    message: "You have a new message from Rahim.",
    time: "8h ago",
  },
  {
    id: 5,
    title: "Course Completed",
    message: "Sara completed 'React Basics'.",
    time: "1d ago",
  },
  {
    id: 6,
    title: "Review Posted",
    message: "A student left a 5-star review.",
    time: "2d ago",
  },
];

export default function Header({
  title,
  user,
  links,
  themeClass = "theme-student",
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, right: 0 });

  const bellBtnRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const breadcrumb = useBreadcrumb(links);
  const displayTitle = title ?? breadcrumb;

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
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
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
                // মোবাইলে স্ক্রিনের মাঝখানে রাখার জন্য লজিক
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
                <button className="text-[12px] text-blue-600 font-bold cursor-pointer hover:underline">
                  Mark all read
                </button>
              </div>

              <div className="max-h-[380px] overflow-y-auto custom-scrollbar">
                {notifications.length > 0 ? (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className="px-5 py-4 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0 transition-all group"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <p className="text-[13px] font-bold text-gray-900 group-hover:text-orange-500 transition-colors">
                          {n.title}
                        </p>
                        <p className="text-[10px] text-gray-400 font-medium">
                          {n.time}
                        </p>
                      </div>
                      <p className="text-[12px] text-gray-500 leading-relaxed">
                        {n.message}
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
                <button className="text-[13px] font-bold text-gray-500 hover:text-gray-800 cursor-pointer transition-colors w-full py-1">
                  View all activity
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Profile Info */}
        <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-lg font-bold">
                {user.name.charAt(0)}
              </div>
            )}
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-bold text-gray-900">{user.name}</span>
            <span className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">
              {user.role}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
