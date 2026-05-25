import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../App";
import NotFound from "../pages/NotFound";
import Home from "../pages/Home";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";

import AdminLayout from "@/Layout/AdminLayout";
import AdminDashboardPage from "@/pages/Admin/AdminDashboardPage";
import SettingsPage from "@/pages/Admin/SettingsPage";

import ClientLayout from "@/Layout/ClientLayout";
import ClientDashboardPage from "@/pages/Client/ClientDashboardPage";

import DashboardLayout from "@/Layout/DashboardLayout";
import StudentDashboardPage from "@/pages/student/Dashboard/Dashboard";

import TeacherDashboardPage from "@/pages/teacher/TeacherDashboardPage";
import PrivateLessonsPage from "../pages/teacher/PrivateLessonsPage";
import GroupClassesPage from "../pages/teacher/GroupClassesPage";
import CalendarPage from "../pages/teacher/CalendarPage";
import StudentsPage from "../pages/teacher/StudentsPage";
import MessagePage from "../pages/teacher/MessagePage";
import EarningPage from "../pages/teacher/EarningPage";
import TeacherSettingsPage from "../pages/teacher/SettingsPage";

import CreateCourseLayout from "../components/TeacherDashboard/dashboard/createCourse/CreateCourseLayout";
import BasicInfoPage from "../pages/teacher/CreateCourse/BasicInfoPage";
import LessonsPage from "../pages/teacher/CreateCourse/LessonsPage";
import SchedulePage from "../pages/teacher/CreateCourse/SchedulePage";
import PricingCapacityPage from "../pages/teacher/CreateCourse/PricingCapacityPage";
import PublishPage from "../pages/teacher/CreateCourse/PublishPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
    ],
  },

  /* Client Dashboard */
  {
    path: "/client-dashboard",
    element: <ClientLayout />,
    children: [
      { index: true, element: <ClientDashboardPage /> },
      { path: "dashboard", element: <ClientDashboardPage /> },
    ],
  },

  /* Admin Dashboard */
  {
    path: "/admin-dashboard",
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminDashboardPage /> },
      { path: "dashboard", element: <AdminDashboardPage /> },
      { path: "settings", element: <SettingsPage /> },
    ],
  },

  /* LMS Student Dashboard */
  {
    path: "/student",
    element: <DashboardLayout role="student" />,
    children: [
      { index: true, element: <StudentDashboardPage /> },
      { path: "dashboard", element: <StudentDashboardPage /> },
      { path: "my-lesson", element: <div>My Lesson Content</div> },
      { path: "group-classes", element: <div>Group Classes Content</div> },
      { path: "calendar", element: <div>Calendar Content</div> },
      { path: "billing", element: <div>Payment & Billing Content</div> },
      { path: "messages", element: <div>Messages Content</div> },
      { path: "settings", element: <div>Settings Content</div> },
    ],
  },

  /* LMS Teacher Dashboard */
  {
    path: "/teacher",
    element: <DashboardLayout role="teacher" />,
    children: [
      { index: true, element: <TeacherDashboardPage /> },
      { path: "dashboard", element: <TeacherDashboardPage /> },
      { path: "private-lessons", element: <PrivateLessonsPage /> },
      { path: "group-classes", element: <GroupClassesPage /> },
      { path: "calendar", element: <CalendarPage /> },
      { path: "students", element: <StudentsPage /> },
      { path: "message", element: <MessagePage /> },
      { path: "earning", element: <EarningPage /> },
      { path: "settings", element: <TeacherSettingsPage /> },
      {
        path: "create-course",
        element: <CreateCourseLayout />,
        children: [
          {
            index: true,
            element: (
              <Navigate to="/teacher/create-course/basic-info" replace />
            ),
          },
          { path: "basic-info", element: <BasicInfoPage /> },
          { path: "lessons", element: <LessonsPage /> },
          { path: "schedule", element: <SchedulePage /> },
          { path: "pricing-capacity", element: <PricingCapacityPage /> },
          { path: "publish", element: <PublishPage /> },
        ],
      },
    ],
  },

  { path: "*", element: <NotFound /> },
]);

export default router;
