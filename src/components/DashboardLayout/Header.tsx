import { Bell, Menu } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useState } from "react";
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
  onMenuClick?: () => void;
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

export default function Header({
  title,
  user,
  links,
  themeClass = "theme-student",
  onMenuClick, // ✅ destructure করা হয়েছে
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const breadcrumb = useBreadcrumb(links);
  const displayTitle = title ?? breadcrumb;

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
            <Sidebar links={links} user={user} className="flex border-r-0" onLinkClick={() => setOpen(false)} />
          </SheetContent>
        </Sheet>

        {/* Desktop Sidebar Toggle Button ✅ */}
        {onMenuClick && (
          <button
            onClick={onMenuClick}
            className="hidden md:flex p-2 -ml-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
            title="Toggle sidebar"
          >
            <Menu size={22} />
          </button>
        )}

        {/* Dynamic Breadcrumb Title */}
        <h1 className="text-xl font-bold text-[#0E3128] hidden md:block">
          {displayTitle}
        </h1>
      </div>

      <div className="flex items-center gap-6">
        {/* Notification Bell */}
        <button className="relative text-gray-500 hover:text-brand transition-colors">
          <Bell size={22} strokeWidth={2} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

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
