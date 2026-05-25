import { useNavigate } from "react-router-dom";
import { Bell, Plus } from "lucide-react";
import StatsCard from "../../components/TeacherDashboard/dashboard/StatsCard";
import UpcomingLessonItem from "../../components/TeacherDashboard/dashboard/UpcomingLessonItem";
import WeeklyLessonsChart from "../../components/TeacherDashboard/dashboard/WeeklyLessonsChart";
import RevenueChart from "../../components/TeacherDashboard/dashboard/RevenueChart";
import RecentActivityItem from "../../components/TeacherDashboard/dashboard/RecentActivityItem";
import {
  statsData,
  upcomingLessons,
  recentActivities,
  weeklyData,
  revenueData,
  StatItem,
  UpcomingLesson,
  RecentActivity,
} from "@/data/teacherDashboardData";

export default function TeacherDashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-[#F9FAFB]">
      {/* Top Navbar */}
      <header className="h-[72px] bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10">
        <h1 className="text-[20px] font-semibold text-gray-900">
          Dashboard Overview
        </h1>
        <div className="flex items-center gap-4">
          <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
            <Bell size={20} className="text-gray-600" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-[40px] h-[40px] rounded-full overflow-hidden bg-gray-200">
              <img
                src="https://i.pravatar.cc/40?img=12"
                alt="Istiak Turjo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold text-gray-900 leading-tight">
                Istiak Turjo
              </span>
              <span className="text-[12px] text-gray-500 leading-tight">
                Student
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 p-8 space-y-6">
        {/* Welcome Banner */}
        <div className="bg-[#F3F4F6] rounded-2xl p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-[72px] h-[72px] rounded-xl overflow-hidden bg-orange-100 shrink-0">
              <img
                src="https://i.pravatar.cc/72?img=12"
                alt="Turjo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-[26px] font-bold text-orange-500">
                Welcome back, Turjo!
              </h2>
              <p className="text-[14px] text-gray-500 mt-0.5">
                Ready to continue your learning journey?
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate("/teacher/create-course/basic-info")}
            className="flex items-center gap-2 bg-[#1B2E2B] text-white px-5 py-3 rounded-xl text-[14px] font-semibold hover:bg-[#243d39] transition-colors"
          >
            Create Course <Plus size={16} />
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-5">
          {statsData.map((stat: StatItem) => (
            <StatsCard key={stat.id} {...stat} />
          ))}
        </div>

        {/* Upcoming Lessons + Weekly Lessons */}
        <div className="grid grid-cols-[1fr_380px] gap-5">
          {/* Upcoming Lessons */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[16px] font-semibold text-gray-900">
                Upcoming Lessons
              </h3>
              <button className="text-[13px] font-medium text-orange-500 hover:underline">
                View all
              </button>
            </div>
            <div className="space-y-3">
              {upcomingLessons.map((lesson: UpcomingLesson) => (
                <UpcomingLessonItem
                  key={lesson.id}
                  id={lesson.id}
                  title={lesson.title}
                  datetime={lesson.datetime}
                  status={lesson.status}
                  thumbnail={lesson.thumbnail}
                />
              ))}
            </div>
          </div>

          {/* Weekly Lessons Chart */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <h3 className="text-[16px] font-semibold text-gray-900 mb-5">
              Weekly Lessons
            </h3>
            <WeeklyLessonsChart data={weeklyData} />
          </div>
        </div>

        {/* Revenue + Recent Activity */}
        <div className="grid grid-cols-[1fr_340px] gap-5">
          {/* Revenue Overview */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-1">
              <div>
                <h3 className="text-[16px] font-semibold text-gray-900">
                  Revenue Overview
                </h3>
                <p className="text-[12px] text-gray-400 mt-0.5">
                  Monthly earnings, Jan–Jun 2024
                </p>
              </div>
              <span className="text-[18px] font-bold text-gray-900">
                $59,840
              </span>
            </div>
            <RevenueChart data={revenueData} />
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <h3 className="text-[16px] font-semibold text-gray-900 mb-5">
              Recent Activity
            </h3>
            <div className="space-y-3">
              {recentActivities.map((activity: RecentActivity) => (
                <RecentActivityItem
                  key={activity.id}
                  id={activity.id}
                  title={activity.title}
                  subtitle={activity.subtitle}
                  time={activity.time}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
