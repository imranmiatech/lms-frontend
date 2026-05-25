import { Link, useLocation } from "react-router-dom";
import { Power } from "lucide-react";
import clsx from "clsx";
import brandLogo from "@/assets/brand_logo.png";

export interface SidebarLink {
  label: string;
  icon?: React.ReactNode;
  path: string;
}

export interface SidebarProps {
  links: SidebarLink[];
  user: {
    name: string;
    role: string;
    image?: string;
  };
  className?: string;
}

export default function Sidebar({ links, user, className }: SidebarProps) {
  const location = useLocation();

  return (
    <aside className={clsx("w-[280px] h-screen bg-white border-r pt-6 border-gray-100 flex-col sticky top-0 shrink-0", className)}>
      {/* Logo Area */}
      <div className="h-[120px] flex items-center justify-center shrink-0">
        <Link to="/" className="flex items-center justify-center">
          <img
            src={brandLogo}
            alt="BRAENS Logo"
            className="w-[140px] h-auto object-contain"
          />
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-5 py-4 space-y-3 overflow-y-auto">
        {links.map((link) => {
          const isActive =
            location.pathname === link.path ||
            location.pathname.startsWith(link.path + "/");

          return (
            <Link
              key={link.path}
              to={link.path}
              className={clsx(
                "flex items-center gap-3 px-4 py-3.5 rounded-xl text-[15px] font-medium transition-all duration-200",
                isActive
                  ? "bg-brand text-white shadow-sm"
                  : "bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB]",
              )}
            >
              <div
                className={clsx(
                  "w-5 h-5 flex items-center justify-center",
                  isActive ? "text-white" : "text-[#6B7280]",
                )}
              >
                {link.icon}
              </div>
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile Card */}
      <div className="p-5 mt-auto">
        <div className="flex items-center justify-between p-2 rounded-2xl border border-gray-200 bg-white">
          {/* User Info */}
          <div className="flex items-center gap-3 pl-1">
            <div className="w-[38px] h-[38px] rounded-full overflow-hidden bg-gray-200 shrink-0">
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
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold text-gray-900 leading-tight truncate max-w-[100px]">
                {user.name}
              </span>
              <span className="text-[12px] text-gray-500 capitalize leading-tight mt-0.5">
                {user.role}
              </span>
            </div>
          </div>

          {/* Separator and Logout */}
          <div className="flex items-center">
            <div className="w-[1px] h-10 bg-gray-200 mr-2"></div>
            <button className="text-red-500 p-2 hover:bg-red-50 rounded-xl transition-colors">
              <Power size={20} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
