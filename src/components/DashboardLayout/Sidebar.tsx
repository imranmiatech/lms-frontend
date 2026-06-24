import { Link, useLocation, useNavigate } from "react-router-dom";
import { Power, User } from "lucide-react";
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
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onLinkClick?: () => void;
}

import { useAppDispatch } from "@/redux/hooks/redux-hook";
import { logOut } from "@/redux/features/auth/authSlice";

export default function Sidebar({
  links,
  user,
  className,
  collapsed = false,
  onLinkClick,
}: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // Get "from" query param to determine which sidebar item should be active
  const searchParams = new URLSearchParams(location.search);
  const from = searchParams.get("from");

  return (
    <aside
      className={clsx(
        "h-screen bg-white md:border-r border-gray-100 flex flex-col sticky top-0 shrink-0 overflow-hidden transition-all duration-300 ease-in-out w-full",
        className,
      )}
    >
      <div className="h-[60px] md:h-[66px] lg:h-[72px] flex items-center justify-center px-3 md:px-4 shrink-0 mt-10">
        <div
          className={clsx(
            "transition-all duration-300 overflow-hidden flex items-center justify-center",
            collapsed ? "w-0 opacity-0" : "w-auto opacity-100",
          )}
        >
          <Link to="/" className="flex md:mt-14 items-center justify-center">
            <img
              src={brandLogo}
              alt="BRAENS Logo"
              className="w-[90px] md:w-[100px] lg:w-[110px] h-auto object-contain"
            />
          </Link>
        </div>
      </div>

      <nav className="flex-1 mt-10 px-2 md:px-3 py-3 md:py-4 space-y-1 md:space-y-2 overflow-y-auto overflow-x-hidden">
        {links.map((link) => {
          const isActive = (() => {
            if (location.pathname === link.path) return true;
            if (location.pathname.startsWith(link.path + "/")) return true;

            // When on create-course page, check "from" param to highlight correct sidebar item
            if (location.pathname.includes("create-course")) {
              if (from === "dashboard" && link.path.includes("dashboard"))
                return true;
              if (
                from === "private-lessons" &&
                link.path.includes("private-lessons")
              )
                return true;
            }

            return false;
          })();

          return (
            <Link
              key={link.path}
              to={link.path}
              title={collapsed ? link.label : undefined}
              onClick={onLinkClick}
              className={clsx(
                "flex items-center gap-2 md:gap-3 px-2 md:px-3 py-2.5 md:py-3 rounded-xl font-medium transition-all duration-200 whitespace-nowrap overflow-hidden",
                "text-[12px] md:text-[13px] lg:text-[14px]",
                collapsed ? "justify-center" : "justify-start",
                isActive
                  ? "bg-brand text-white shadow-sm"
                  : "bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB]",
              )}
            >
              <div
                className={clsx(
                  "flex items-center justify-center shrink-0",
                  "w-4 h-4 md:w-5 md:h-5",
                  isActive ? "text-white" : "text-[#6B7280]",
                )}
              >
                {link.icon}
              </div>

              <span
                className={clsx(
                  "transition-all duration-300 overflow-hidden whitespace-nowrap",
                  collapsed ? "w-0 opacity-0" : "w-auto opacity-100",
                )}
              >
                {link.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile Card */}
      <div
        className={clsx(
          "mt-auto transition-all duration-300",
          collapsed ? "p-2" : "p-2 md:p-3",
        )}
      >
        <div
          className={clsx(
            "flex items-center rounded-xl md:rounded-2xl border border-gray-200 bg-white transition-all duration-300 p-1.5 md:p-2",
            collapsed ? "justify-center" : "justify-between",
          )}
        >
          {/* Avatar */}
          <div className="w-[30px] h-[30px] md:w-[34px] md:h-[34px] lg:w-[36px] lg:h-[36px] rounded-full overflow-hidden bg-gray-200 shrink-0">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <User size={18} />
              </div>
            )}
          </div>

          {/* Name + Role + Logout */}
          <div
            className={clsx(
              "flex items-center flex-1 min-w-0 transition-all duration-300 overflow-hidden",
              collapsed
                ? "w-0 opacity-0 ml-0"
                : "w-auto opacity-100 ml-1.5 md:ml-2",
            )}
          >
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-[11px] md:text-[12px] lg:text-[13px] font-semibold text-gray-900 leading-tight truncate">
                {user.name}
              </span>
              <span className="text-[10px] md:text-[11px] text-gray-500 capitalize leading-tight mt-0.5">
                {user.role}
              </span>
            </div>

            <div className="flex items-center ml-1.5 md:ml-2 shrink-0">
              <div className="w-[1px] h-7 md:h-8 bg-gray-200 mr-1.5 md:mr-2" />
              <button
                onClick={() => {
                  dispatch(logOut());
                  navigate("/");
                }}
                className="text-red-500 p-1 md:p-1.5 hover:bg-red-50 rounded-lg md:rounded-xl transition-colors"
                title="Logout"
              >
                <Power size={14} strokeWidth={2} className="md:w-4 md:h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
