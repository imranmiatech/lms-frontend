import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../App";
import NotFound from "../pages/NotFound";
import Home from "../pages/Home";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import VerifyOtp from "@/pages/VerifyOtp";

import AdminLayout from "@/Layout/AdminLayout";
import AdminDashboardPage from "@/pages/Admin/AdminDashboardPage";
import UserManagementPage from "@/pages/Admin/UserManagementPage";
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
import LiveClassPage from "@/pages/student/LiveClass/LiveClass";
import TeacherListPage from "@/components/Home/FindYourPerfectTeacher/TeacherListPage";
import TeacherDetailsPage from "@/components/Home/FindYourPerfectTeacher/TeacherDetailsPage";

import TeacherSettingsPage from "../pages/teacher/SettingsPage";
import PrivateLessonsPage from "../pages/teacher/PrivateLessonsPage";
import StudentsPage from "../pages/teacher/StudentsPage";
import MessagePage from "../pages/teacher/MessagePage";
import EarningPage from "../pages/teacher/EarningPage";

import TeacherDashboardPage from "../pages/teacher/TeacherDashboardPage";
import CreateCourseLayout from "../components/TeacherDashboard/dashboard/createCourse/CreateCourseLayout";
import EditCourseLayout from "../components/TeacherDashboard/dashboard/editCourse/EditCourseLayout";
import BasicInfoPage from "../pages/teacher/CreateCourse/BasicInfoPage";
import LessonsPage from "../pages/teacher/CreateCourse/LessonsPage";
import SchedulePage from "../pages/teacher/CreateCourse/SchedulePage";
import PricingCapacityPage from "../pages/teacher/CreateCourse/PricingCapacityPage";
import PublishPage from "../pages/teacher/CreateCourse/PublishPage";
import CoursesPage from "@/pages/CoursesPage";
import CourseDetailsPage from "@/pages/CourseDetails/CourseDetailsPage";
import AboutPage from "@/pages/AboutPage/AboutPage";
import ContactPage from "@/pages/ContactPage/ContactPage";
import StudentGroupClasses from "@/pages/student/StudentGroupClasses/StudentGroupClasses";
import StudentPrivateLessonsPage from "@/pages/student/PrivateLessons/PrivateLessonsPage";
import StudentWaitingRoom from "@/pages/student/PrivateLessons/StudentWaitingRoom";
import GenericLiveClassPage from "@/pages/LiveClass/LiveClassPage";

import TeacherGroupClassesPage from "../pages/teacher/GroupClassesPages";
import ManageCoursePage from "../pages/teacher/ManageCoursePage";
import TeacherProfileSetup from "@/pages/TeacherProfileSetup/TeacherProfileSetup";
import PaymentSuccess from "@/components/Home/Hero/PaymentSuccess";

// ✅ NEW: Student Details Page (replaces the old placeholder)
import StudentDetailsPage from "@/pages/teacher/Students/StudentDetailsPage";
import CalendarView from "@/components/TeacherDashboard/Calender/CalendarView";
import TeacherWaitingRoom from "@/pages/teacher/LiveClass/TeacherWaitingRoom";
import TeacherPrivateWaitingRoom from "@/pages/teacher/LiveClass/TeacherPrivateWaitingRoom";
import GroupClassPage from "@/pages/Admin/GroupClassPage";
import GroupClassDetails from "@/components/AdminDashboard/GroupClass/GroupClassDetails";
import BookingPage from "@/pages/Admin/BookingPage";
import PayoutsPages from "@/pages/Admin/PayoutsPages";
import SupportPage from "@/pages/Admin/SupportPage";
import AdminPaymentsPage from "@/pages/Admin/AdminPaymentsPage";
import AllNotification from "@/components/AdminDashboard/Shared/AllNotification";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsConditions from "@/pages/TermsConditions";
import AllNotificationsPage from "@/pages/AllNotificationsPage";
import SubscribtionTable from "@/components/AdminDashboard/Subscribtion/SubscribtionTable";
import PaymentCourseSuccess from "@/components/Home/Hero/PaymentCourseSuccess";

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
        path: "/verify-otp",
        element: <VerifyOtp />,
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
      // {
      //   path: "/payment/success",
      //   element: <PaymentSuccess />,
      // },
      {
        path: "/payment/success",
        element: <PaymentCourseSuccess />,
      },
      {
        path: "/payment/checkout/success",
        element: <PaymentSuccess />,
      },
      {
        path: "/about",
        element: <AboutPage />,
      },
      {
        path: "/contact",
        element: <ContactPage />,
      },
      {
        path: "/terms-conditions",
        element: <TermsConditions />,
      },
      {
        path: "/privacy-policy",
        element: <PrivacyPolicy />,
      },
    ],
  },

  /* Live Class Route (Full Screen) */
  {
    path: "/live-class",
    element: <GenericLiveClassPage />,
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
      {
        index: true,
        element: <Navigate to="dashboard" replace />,
      },
      { path: "dashboard", element: <AdminDashboardPage /> },
      { path: "user", element: <UserManagementPage /> },
      { path: "group-class", element: <GroupClassPage /> },
      { path: "group-class/:id", element: <GroupClassDetails /> },
      { path: "booking", element: <BookingPage /> },
      { path: "payments", element: <AdminPaymentsPage /> },
      { path: "payouts", element: <PayoutsPages /> },
      { path: "support", element: <SupportPage /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "all-notifications", element: <AllNotification /> },
      { path: "subscribtion", element: <SubscribtionTable /> },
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
      { path: "live-class/:lessonId", element: <LiveClassPage /> },
      { path: "private-lessons", element: <StudentPrivateLessonsPage /> },
      {
        path: "private-lessons/:paymentId/preview",
        element: <StudentWaitingRoom />,
      },
      { path: "group-classes", element: <StudentGroupClasses /> },
      { path: "calendar", element: <CalendarPage /> },
      { path: "payments", element: <PaymentsPage /> },
      { path: "messages", element: <MessagesPage /> },
      { path: "settings", element: <StudentSettingsPage /> },
      { path: "all-notifications", element: <AllNotificationsPage /> },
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

      // Group Classes Routes
      {
        path: "group-classes",
        children: [
          { index: true, element: <TeacherGroupClassesPage /> },
          { path: ":courseId", element: <ManageCoursePage /> },
        ],
      },

      {
        path: "live-class/preview/:courseId/:curriculumIndex",
        element: <TeacherWaitingRoom />,
      },
      {
        path: "private-lessons/:paymentId/preview",
        element: <TeacherPrivateWaitingRoom />,
      },

      { path: "calendar", element: <CalendarView></CalendarView> },

      // ✅ Students Routes
      { path: "students", element: <StudentsPage /> },
      { path: "students/:id", element: <StudentDetailsPage /> },

      { path: "message", element: <MessagePage /> },
      { path: "earning", element: <EarningPage /> },
      { path: "settings", element: <TeacherSettingsPage /> },
      { path: "settings/edit/basic-info", element: <TeacherSettingsPage /> },
      { path: "settings/edit/profile-info", element: <TeacherSettingsPage /> },
      {
        path: "settings/edit/profile-info-2",
        element: <TeacherSettingsPage />,
      },

      { path: "all-notifications", element: <AllNotificationsPage /> },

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
        path: "edit-course/:courseId",
        element: <EditCourseLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="basic-info" replace />,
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
