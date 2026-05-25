import React from "react";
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
import Sidebar, { SidebarLink } from "./components/Sidebar";
import Header from "./components/Header";
import { Outlet } from "react-router-dom";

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
    label: "Payment & Billing",
    path: "/student/billing",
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

// Placeholder User Data (can be fetched from Redux or Context)
const userData = {
  name: "Istiak Turjo",
  role: "student", // default
  image: "https://i.pravatar.cc/150?u=a042581f4e29026704d", // sample avatar
};

export default function DashboardLayout({ role }: DashboardLayoutProps) {
  const links = role === "teacher" ? TEACHER_LINKS : STUDENT_LINKS;

  // Modify user role text for demo purposes based on prop
  const displayUser = {
    ...userData,
    role: role === "teacher" ? "Programmer" : "Student",
  };

  return (
    <div
      className={`flex h-screen bg-[#f8f9fa] overflow-hidden ${role === "teacher" ? "theme-teacher" : "theme-student"}`}
    >
      {/* Sidebar */}
      <Sidebar links={links} user={displayUser} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <Header user={displayUser} />

        {/* Page Content Container */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 border">
          <div className="h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
