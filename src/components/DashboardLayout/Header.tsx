import { Bell, Menu } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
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

  // Outside click logic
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
        {/* Mobile Menu Trigger — Sheet */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button className="md:hidden p-2 -ml-2 text-gray-500 hover:bg-gray-50 rounded-lg transition-colors">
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

        {/* Dynamic Breadcrumb Title */}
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
                top: rect.bottom + 8,
                right: window.innerWidth - rect.right,
              });
            }
            setShowNotifications((prev) => !prev);
          }}
          className="relative text-gray-500 hover:text-orange-400 transition-colors cursor-pointer"
        >
          <Bell size={22} strokeWidth={2} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>

        {/* Notifications Dropdown — fixed to viewport */}
        {showNotifications && (
          <div
            ref={dropdownRef}
            style={{
              position: "fixed",
              top: dropdownPos.top,
              right: dropdownPos.right,
              zIndex: 9999,
            }}
            className="w-72 bg-white border border-gray-200 rounded-xl shadow-2xl py-2"
          >
            <div className="px-4 py-2 border-b border-gray-100 flex items-center justify-between">
              <span className="font-bold text-sm text-gray-800">
                Notifications
              </span>
              <span className="text-xs text-blue-600 font-medium cursor-pointer hover:underline">
                Mark all read
              </span>
            </div>
            <div className="max-h-[340px] overflow-y-auto">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0 transition-colors"
                >
                  <p className="text-[12px] font-semibold text-gray-900">
                    {n.title}
                  </p>
                  <p className="text-[11px] text-gray-500">{n.message}</p>
                  <p className="text-[9px] text-gray-400 mt-1">{n.time}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile Info */}
        <div className="flex items-center gap-3 pl-6 border-l border-gray-200">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 shrink-0">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500 text-lg font-medium">
                {user.name.charAt(0)}
              </div>
            )}
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-bold text-gray-900">{user.name}</span>
            <span className="text-xs text-gray-500 capitalize">
              {user.role}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
