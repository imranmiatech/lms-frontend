import WelcomeBanner from "./components/WelcomeBanner";
import StatCards from "./components/StatCards";

import NextLessonCard from "./components/NextLessonCard";

import TodaysSchedule from "./components/TodaysSchedule";
import LearningProgress from "./components/LearningProgress";
import RecentActivity from "./components/RecentActivity";
import { useGetStudentDashboardOverviewQuery } from "@/redux/features/studentDashboard/dashboard/dashboardApi";

export default function StudentDashboardPage() {
  const { data: overviewData, isLoading } =
    useGetStudentDashboardOverviewQuery();

  return (
    <div className="w-full pb-5">
      {/* 1. Top Banner */}
      <WelcomeBanner
        name={overviewData?.data?.welcome?.name || "Student"}
        message={overviewData?.data?.welcome?.message}
      />

      {/* 2. Stats Row */}
      <StatCards />

      {/* Grid for Next Lesson, Today's Schedule, and Learning Progress */}
      <div className="mb-8 bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
        <NextLessonCard />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="flex flex-col gap-8 h-full">
          {/* Today's Schedule Section */}
          <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 h-full">
            <TodaysSchedule />
          </div>
        </div>

        <div className="flex flex-col gap-8 h-full">
          {/* Learning Progress Section */}
          <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 h-full">
            <LearningProgress />
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="mb-8 bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100">
        <RecentActivity />
      </div>
    </div>
  );
}
