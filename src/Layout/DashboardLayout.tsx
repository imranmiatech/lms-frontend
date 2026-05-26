import { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Calendar,
  GraduationCap,
  MessageSquare,
  Wallet,
  Settings,
  CreditCard,
} from "lucide-react";
import Sidebar, { SidebarLink } from "../components/DashboardLayout/Sidebar";
import Header from "../components/DashboardLayout/Header";
import { Outlet, useLocation } from "react-router-dom";

interface DashboardLayoutProps {
  role: "student" | "teacher";
}

const TEACHER_LINKS: SidebarLink[] = [
  {
    label: "Dashboard",
    path: "/teacher/dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  {
    label: "Private Lessons",
    path: "/teacher/private-lessons",
    icon: <BookOpen size={20} />,
  },
  {
    label: "Group Classes",
    path: "/teacher/group-classes",
    icon: <Users size={20} />,
  },
  {
    label: "Calendar",
    path: "/teacher/calendar",
    icon: <Calendar size={20} />,
  },
  {
    label: "Students",
    path: "/teacher/students",
    icon: <GraduationCap size={20} />,
  },
  {
    label: "Message",
    path: "/teacher/message",
    icon: <MessageSquare size={20} />,
  },
  { label: "Earning", path: "/teacher/earning", icon: <Wallet size={20} /> },
  {
    label: "Settings",
    path: "/teacher/settings",
    icon: <Settings size={20} />,
  },
];

const STUDENT_LINKS: SidebarLink[] = [
  {
    label: "Dashboard",
    path: "/student/dashboard",
    icon: <LayoutDashboard size={20} />,
  },
  {
    label: "My Lesson",
    path: "/student/my-lesson",
    icon: <BookOpen size={20} />,
  },
  {
    label: "Group Classes",
    path: "/student/group-classes",
    icon: <Users size={20} />,
  },
  {
    label: "Calendar",
    path: "/student/calendar",
    icon: <Calendar size={20} />,
  },
  {
    label: "Payments & Billing",
    path: "/student/payments",
    icon: <CreditCard size={20} />,
  },
  {
    label: "Messages",
    path: "/student/messages",
    icon: <MessageSquare size={20} />,
  },
  {
    label: "Settings",
    path: "/student/settings",
    icon: <Settings size={20} />,
  },
];

const userData = {
  name: "Istiak Turjo",
  image: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
};

export default function DashboardLayout({ role }: DashboardLayoutProps) {
  const location = useLocation();
  const links = role === "teacher" ? TEACHER_LINKS : STUDENT_LINKS;

  // ── Sidebar collapse state ──
  const [collapsed, setCollapsed] = useState(false);

  const displayUser = {
    ...userData,
    role: role === "teacher" ? "Teacher" : "Student",
  };

  const getPageTitle = (): string => {
    const path = location.pathname;
    const activeLink = links.find(
      (link) => path === link.path || path.startsWith(link.path + "/"),
    );
    const parentLabel = activeLink ? activeLink.label : "Dashboard";
    const isRootOfLink = activeLink && path === activeLink.path;
    if (isRootOfLink || !activeLink) return `${parentLabel} Overview`;
    return `${parentLabel} Overview`;
  };

  const themeClass = role === "teacher" ? "theme-teacher" : "theme-student";

  return (
    <div className={`flex h-screen bg-[#F5F9FA] overflow-hidden ${themeClass}`}>
      {/* Sidebar — Desktop only, width transitions smoothly */}
      <div
        className="hidden md:flex flex-shrink-0 transition-all duration-300 ease-in-out"
        style={{ width: collapsed ? "72px" : "240px" }}
      >
        <Sidebar
          links={links}
          user={displayUser}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
          className="w-full"
        />
      </div>

      {/* Main Content Area — flex-1 so it fills remaining space */}
      <div className="flex-1 flex flex-col h-full overflow-hidden min-w-0">
        {/* Header */}
        <Header
          user={displayUser}
          title={getPageTitle()}
          links={links}
          themeClass={themeClass}
          onMenuClick={() => setCollapsed((prev) => !prev)}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
