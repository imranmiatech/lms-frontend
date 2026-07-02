import { Link, useLocation, useNavigate } from "react-router-dom";
import { Power } from "lucide-react";
import clsx from "clsx";
import brandLogo from "@/assets/brand_logo.png";
import { useDispatch } from "react-redux";
import { logOut } from "@/redux/features/auth/authSlice";
import { useGetAdminProfileQuery } from "@/redux/features/admin/adminSetting/adminSettingApi";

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

const AdminSidebar = ({
  links,
  user,
  className,
  collapsed = false,
  onLinkClick,
}: SidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const dispatch = useDispatch();

    const { data: myProfile } = useGetAdminProfileQuery();

    console.log(myProfile,"sdffffffffffffffffffffffffffffffffffffffffffffffffffffffff") 

    const userName = myProfile?.data?.fullName || user.name;
    const userRole = myProfile?.data?.role || user.role;
    
    // Check if the image URL is an auto-generated/pravatar placeholder
    const isAutoImage = (url?: string) => {
      return !url || url.includes("pravatar.cc") || url.includes("placeholder");
    };

    const userImage = myProfile?.data?.avatarUrl && !isAutoImage(myProfile.data.avatarUrl)
      ? myProfile.data.avatarUrl
      : (user.image && !isAutoImage(user.image) ? user.image : undefined);

    const dynamicUser = {
      name: userName,
      role: userRole,
      image: userImage || undefined,
    };

  const handleLogout = () => {
    dispatch(logOut());
    localStorage.removeItem("persist:auth");
    navigate("/");
  };


  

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
      <Link to="/">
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
      </Link>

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
                "flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-[8px] font-medium transition-all duration-200 whitespace-nowrap overflow-hidden",
                "text-[14px] md:text-[15px]",
                collapsed ? "justify-center" : "justify-start",
                isActive
                  ? "bg-[#132B25] text-white shadow-sm"
                  : "bg-[#EFF1F5] text-[#344054] hover:bg-[#E2E5EA]",
              )}
            >
              <div
                className={clsx(
                  "flex items-center justify-center shrink-0",
                  "w-4 h-4 md:w-5 md:h-5",
                  isActive ? "text-white" : "text-[#475467]",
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
            {dynamicUser.image ? (
              <img
                src={dynamicUser.image}
                alt={dynamicUser.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500 text-base font-medium">
                {dynamicUser.name?.charAt(0)?.toUpperCase() || "?"}
              </div>
            )}
          </div>

          {/* Name + Role + Logout */}
          <div onClick={handleLogout} 
            className={clsx(
              "flex items-center cursor-pointer flex-1 min-w-0 transition-all duration-300 overflow-hidden",
              collapsed
                ? "w-0 opacity-0 ml-0"
                : "w-auto opacity-100 ml-1.5 md:ml-2",
            )}
          >
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-[11px] md:text-[12px] lg:text-[13px] font-semibold text-gray-900 leading-tight truncate">
                {dynamicUser.name}
              </span>
              <span className="text-[10px] md:text-[11px] text-gray-500 capitalize leading-tight mt-0.5">
                {dynamicUser.role}
              </span>
            </div>

            <div className="flex items-center ml-1.5 md:ml-2 cursor-pointer shrink-0">
              <div className="w-[1px] h-7 md:h-8 bg-gray-200 mr-1.5 md:mr-2" />
              <button
               
                className="text-red-500 p-1 cursor-pointer md:p-1.5 hover:bg-red-50 rounded-lg md:rounded-xl transition-colors"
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
};

export default AdminSidebar;

// // AdminSidebar.tsx
// import logo from "@/assets/Logo/LogoMain.svg";
// import { Badge } from "@/components/ui/badge";

// import { RiShareBoxLine } from "react-icons/ri";
// import { ChevronDown } from "lucide-react";
// import { Link, useLocation } from "react-router-dom";
// import { useState } from "react";

// import { RxDashboard } from "react-icons/rx";
// import { FaUserPlus, FaUsers } from "react-icons/fa";
// import { TbCalendarUser } from "react-icons/tb";
// import { BiSolidUserBadge } from "react-icons/bi";
// import { HiOutlineUserMinus } from "react-icons/hi2";

// import { IconType } from "react-icons";
// import { IoSettingsOutline } from "react-icons/io5";

// // Types
// export interface SidebarItem {
//   icon: IconType; // changed from string to IconType
//   label: string;
//   href?: string;
//   badge?: string;
//   children?: { label: string; href: string }[];
// }

// export interface SidebarProps {
//   items?: SidebarItem[];
//   onItemClick?: () => void;
// }

// // Sidebar Items
// const defaultSidebarItems: SidebarItem[] = [
//   { icon: RxDashboard, label: "Dashboard", href: "/admin-dashboard/dashboard" },
//   {
//     icon: FaUsers,
//     label: "User Management",
//     href: "/admin-dashboard/user-management",
//   },
//   {
//     icon: HiOutlineUserMinus,
//     label: "Patients",
//     href: "/admin-dashboard/patients",
//   },
//   {
//     icon: FaUserPlus,
//     label: "Patient Assignment",
//     href: "/admin-dashboard/patient-assignment",
//   },
//   {
//     icon: BiSolidUserBadge,
//     label: "Protocol Management",
//     href: "/admin-dashboard/protocol-management",
//   },
//   {
//     icon: TbCalendarUser,
//     label: "Audit Log",
//     href: "/admin-dashboard/audit-log",
//   },
//   {
//     icon: IoSettingsOutline,
//     label: "Settings",
//     href: "/admin-dashboard/settings",
//   },
// ];

// const AdminSidebar: React.FC<SidebarProps> = ({
//   items = defaultSidebarItems,
//   onItemClick,
// }) => {
//   const location = useLocation();
//   const [openMenu, setOpenMenu] = useState<string | null>(null);

//   const toggleMenu = (label: string) => {
//     setOpenMenu(openMenu === label ? null : label);
//   };

//   return (
//     <div
//       className="flex flex-col h-full bg-[#29424C]"
//       style={{ boxShadow: "3px 4px 42.3px 0px #0000001A" }}
//     >
//       {/* Logo */}
//       <Link to="/admin-dashboard/dashboard">
//         <div className="flex items-center justify-center p-2 sm:p-3 border-b border-[#C9C6C3] mt-1">
//           <div className="flex justify-center mb-1">
//             <img src={logo} alt="Logo" className="h-8 w-35" />
//           </div>
//         </div>
//       </Link>

//       {/* Navigation */}
//       <nav className="flex-1 p-2 md:p-4">
//         <div className="space-y-4 md:space-y-6">
//           {items.map((item) => {
//             const isActive =
//               location.pathname === item.href ||
//               item.children?.some((child) => location.pathname === child.href);
//             const isOpen = openMenu === item.label;

//             return (
//               <div key={item.label}>
//                 {item.href && !item.children ? (
//                   <Link
//                     to={item.href}
//                     onClick={onItemClick}
//                     className={`group flex items-center justify-between w-full px-3 py-2 text-sm font-normal transition-all duration-300 ease-in-out ${
//                       isActive
//                         ? "text-[#F3AA4B] bg-[#FEF7ED] rounded-xl shadow-md"
//                         : "text-white hover:text-[#F3AA4B] hover:bg-[#FEF7ED] hover:rounded-xl hover:shadow-md"
//                     }`}
//                   >
//                     <div className="flex items-center space-x-2 md:text-lg">
//                       <item.icon
//                         className={`w-5 h-5 transition-all duration-300 ${
//                           isActive
//                             ? "text-[#F3AA4B]"
//                             : "text-white group-hover:text-[#F3AA4B]"
//                         }`}
//                       />
//                       <span>{item.label}</span>
//                     </div>
//                   </Link>
//                 ) : (
//                   <button
//                     onClick={() => toggleMenu(item.label)}
//                     className={`group flex items-center justify-between w-full px-3 py-2 text-sm font-normal transition-all duration-300 ease-in-out cursor-pointer ${
//                       isActive
//                         ? "text-[#3A5CFF] bg-[#1C1D28] rounded-xl shadow-md"
//                         : "text-white hover:text-[#3A5CFF] hover:bg-[#1C1D28]/80 hover:rounded-xl hover:shadow-md"
//                     }`}
//                   >
//                     <div className="flex items-center space-x-2 md:text-lg">
//                       <item.icon
//                         className={`w-5 h-5 transition-all duration-300 ${
//                           isActive
//                             ? "text-[#3A5CFF]"
//                             : "text-white group-hover:text-[#3A5CFF]"
//                         }`}
//                       />
//                       <span>{item.label}</span>
//                     </div>

//                     {item.children && (
//                       <ChevronDown
//                         className={`w-4 h-4 transform transition-transform duration-300 ${
//                           isOpen ? "rotate-180" : ""
//                         }`}
//                       />
//                     )}

//                     {item.badge && (
//                       <Badge
//                         variant="secondary"
//                         className="text-xs bg-[#3A5CFF]/10 text-[#3A5CFF] border border-[#3A5CFF]/30"
//                       >
//                         {item.badge}
//                       </Badge>
//                     )}
//                   </button>
//                 )}

//                 {item.children && isOpen && (
//                   <div className="ml-6 mt-2 space-y-2">
//                     {item.children.map((child) => {
//                       const childActive = location.pathname === child.href;
//                       return (
//                         <Link
//                           key={child.label}
//                           to={child.href}
//                           onClick={onItemClick}
//                           className={`group block px-3 py-2 text-sm rounded-lg transition-all ${
//                             childActive
//                               ? "text-[#3A5CFF] bg-[#1C1D28]"
//                               : "text-gray-300 hover:text-[#3A5CFF] hover:bg-[#1C1D28]/70"
//                           }`}
//                         >
//                           {child.label}
//                         </Link>
//                       );
//                     })}
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </nav>

//       {/* Help & Support */}
//       <div className="p-2 md:p-4 border-t border-[#C9C6C3]">
//         <div className="flex justify-center mb-1">
//           <img src={logo} alt="Logo" className="h-5 w-auto" />
//         </div>
//         <Link
//           to="/client-dashboard/help-support"
//           className="flex items-center justify-center space-x-3 text-white hover:text-[#3A5BF8] transition-colors"
//         >
//           <span className="text-sm font-medium">Help & Support</span>
//           <RiShareBoxLine className="w-5 h-5 text-gray-300" />
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default AdminSidebar;
