import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../App";
import NotFound from "../pages/NotFound";
import Home from "../pages/Home";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";

import AdminLayout from "@/Layout/AdminLayout";
import AdminDashboardPage from "@/pages/Admin/AdminDashboardPage";
import SettingsPage from "@/pages/Admin/SettingsPage";

import ClientLayout from "@/Layout/ClientLayout";
import ClientDashboardPage from "@/pages/Client/ClientDashboardPage";

import DashboardLayout from "@/Layout/DashboardLayout";
import StudentDashboardPage from "@/pages/student/Dashboard/Dashboard";
import MyLessonPage from "@/pages/student/MyLesson/MyLesson";

import CalendarPage from "@/pages/student/Calendar/Calendar";
import PaymentsPage from "@/pages/student/Payments/Payments";
import MessagesPage from "@/pages/student/Messages/Messages";
import StudentSettingsPage from "@/pages/student/Settings/Settings";
import TeacherListPage from "@/components/Home/FindYourPerfectTeacher/TeacherListPage";
import TeacherDetailsPage from "@/components/Home/FindYourPerfectTeacher/TeacherDetailsPage";

import TeacherSettingsPage from "../pages/teacher/SettingsPage";
import PrivateLessonsPage from "../pages/teacher/PrivateLessonsPage";
import StudentsPage from "../pages/teacher/StudentsPage";
import MessagePage from "../pages/teacher/MessagePage";
import EarningPage from "../pages/teacher/EarningPage";

import TeacherDashboardPage from "../pages/teacher/TeacherDashboardPage";
import CreateCourseLayout from "../components/TeacherDashboard/dashboard/createCourse/CreateCourseLayout";
import BasicInfoPage from "../pages/teacher/CreateCourse/BasicInfoPage";
import LessonsPage from "../pages/teacher/CreateCourse/LessonsPage";
import SchedulePage from "../pages/teacher/CreateCourse/SchedulePage";
import PricingCapacityPage from "../pages/teacher/CreateCourse/PricingCapacityPage";
import PublishPage from "../pages/teacher/CreateCourse/PublishPage";
// import CalendarPages from "@/pages/teacher/CalendarPages";
import CoursesPage from "@/pages/CoursesPage";
import CourseDetailsPage from "@/pages/CourseDetails/CourseDetailsPage";
import AboutPage from "@/pages/AboutPage/AboutPage";
import ContactPage from "@/pages/ContactPage/ContactPage";
import StudentGroupClasses from "@/pages/student/StudentGroupClasses/StudentGroupClasses";
import GroupClassesPages from "@/pages/teacher/GroupClassesPages";
import LiveClassPage from "@/pages/LiveClass/LiveClassPage";

// ✅ NEW IMPORTS
import TeacherGroupClassesPage from "../pages/teacher/GroupClassesPages";
import ManageCoursePage from "../pages/teacher/ManageCoursePage";

import TeacherProfileSetup from "@/pages/TeacherProfileSetup/TeacherProfileSetup";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
      {
        path: "/teacher-setup",
        element: <TeacherProfileSetup />,
      },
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
        path: "/forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: "/reset-password",
        element: <ResetPassword />,
      },
      {
        path: "/teachers",
        element: <TeacherListPage />,
      },
      {
        path: "/teachers/:id",
        element: <TeacherDetailsPage />,
      },
      {
        path: "/courses",
        element: <CoursesPage />,
      },
      // {
      //   path: "/course-details",
      //   element: <CourseDetailsPage />,
      // },
      {
        path: "/course-details/:courseId",
        element: <CourseDetailsPage />,
      },
      {
        path: "/about",
        element: <AboutPage />,
      },
      {
        path: "/contact",
        element: <ContactPage />,
      },
    ],
  },
  
  /* Live Class Route (Full Screen) */
  {
    path: "/live-class",
    element: <LiveClassPage />,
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
      { path: "group-classes", element: <StudentGroupClasses /> },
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
      { index: true, element: <TeacherDashboardPage /> },
      { path: "dashboard", element: <TeacherDashboardPage /> },
      { path: "private-lessons", element: <PrivateLessonsPage /> },
      { path: "group-classes", element: <GroupClassesPages /> },

      // ✅ CHANGED: group-classes now has nested route for manage course
      {
        path: "group-classes",
        children: [
          { index: true, element: <TeacherGroupClassesPage /> },
          { path: ":courseId", element: <ManageCoursePage /> },
        ],
      },

      { path: "calendar", element: <CalendarPage /> },
      { path: "students", element: <StudentsPage /> },
      { path: "message", element: <MessagePage /> },
      { path: "earning", element: <EarningPage /> },
      { path: "settings", element: <TeacherSettingsPage /> },
      { path: "settings/edit/basic-info", element: <TeacherSettingsPage /> },
      { path: "settings/edit/profile-info", element: <TeacherSettingsPage /> },
      {
        path: "settings/edit/profile-info-2",
        element: <TeacherSettingsPage />,
      },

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

  { path: "*", element: <NotFound /> },
]);

export default router;
