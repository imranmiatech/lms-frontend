import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import NotFound from "../pages/NotFound";
import Home from "../pages/Home";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";

import AdminLayout from "@/Layout/AdminLayout";

import AdminDashboardPage from "@/pages/Admin/AdminDashboardPage";
import SettingsPage from "@/pages/Admin/SettingsPage";
import ClientDashboardPage from "@/pages/Client/ClientDashboardPage";
import ClientLayout from "@/Layout/ClientLayout";
import DashboardLayout from "@/Layout/DashboardLayout";
import StudentDashboardPage from "@/pages/student/Dashboard/Dashboard";
import MyLessonPage from "@/pages/student/MyLesson/MyLesson";
import GroupClassesPage from "@/pages/student/GroupClasses/GroupClasses";
import CalendarPage from "@/pages/student/Calendar/Calendar";
import PaymentsPage from "@/pages/student/Payments/Payments";
import MessagesPage from "@/pages/student/Messages/Messages";
import StudentSettingsPage from "@/pages/student/Settings/Settings";
import TeacherListPage from "@/components/Home/FindYourPerfectTeacher/TeacherListPage";
import TeacherDetailsPage from "@/components/Home/FindYourPerfectTeacher/TeacherDetailsPage";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        // path: "/",
        index: true,
        element: <Home />,
      },

      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
      {
        path: "/teachers",
        element: <TeacherListPage />,
      },
      {
        path: "/teachers/:id",
        element: <TeacherDetailsPage />,
      },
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
      { path: "my-lesson", element: <MyLessonPage /> },
      { path: "group-classes", element: <GroupClassesPage /> },
      { path: "calendar", element: <CalendarPage /> },
      { path: "payments", element: <PaymentsPage /> },
      { path: "messages", element: <MessagesPage /> },
      { path: "settings", element: <StudentSettingsPage /> },
    ],
  },

  /* LMS Teacher Dashboard */
  {
    path: "/teacher",
    element: <DashboardLayout role="teacher" />,
    children: [
      {
        index: true,
        element: <div>Teacher Dashboard Content Placeholder</div>,
      },
      {
        path: "dashboard",
        element: <div>Teacher Dashboard Content Placeholder</div>,
      },
      { path: "private-lessons", element: <div>Private Lessons Content</div> },
    ],
  },

  {
    path: "*",
    element: <NotFound />,
  },
]);

export default routes;
