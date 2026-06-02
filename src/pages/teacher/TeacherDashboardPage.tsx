import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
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
      <main className="flex-1 space-y-4 sm:space-y-5 lg:space-y-6">
        {/* ── Welcome Banner ── */}
        <div
          className="
            bg-[#EDEEF0] rounded-2xl
            px-4 py-4
            sm:px-5 sm:py-4
            md:px-6 md:py-5
            group
            transition-shadow duration-300
            hover:shadow-md
          "
          style={{ animation: "floatBanner 4s ease-in-out infinite" }}
        >
          {/* lg devices: normal layout */}
          <div className="hidden lg:flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-[72px] md:h-[72px] rounded-xl overflow-hidden bg-orange-100 shrink-0">
                <img
                  src="/public/p1.jpg"
                  alt="Turjo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h2
                  className="font-bold leading-tight truncate text-[18px] sm:text-[22px] md:text-[26px]"
                  style={{
                    background:
                      "linear-gradient(90deg, #E53E0C 0%, #F97316 55%, #FB923C 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Welcome back, Turjo!
                </h2>
                <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-500 mt-0.5">
                  Ready to continue your learning journey?
                </p>
              </div>
            </div>
            <button
              onClick={() =>
                navigate("/teacher/create-course/basic-info?from=dashboard")
              }
              className="flex items-center cursor-pointer gap-1.5 shrink-0 bg-[#1B2E2B] text-white px-3 py-2 text-[12px] sm:px-4 sm:py-2.5 sm:text-[13px] md:px-5 md:py-3 md:text-[14px] rounded-xl font-semibold hover:bg-[#243d39] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
            >
              Create Course <Plus size={14} className="sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* sm & md devices: button below the paragraph */}
          <div className="block lg:hidden">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-[72px] md:h-[72px] rounded-xl overflow-hidden bg-orange-100 shrink-0">
                <img
                  src="/public/p1.jpg"
                  alt="Turjo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h2
                  className="font-bold leading-tight truncate text-[18px] sm:text-[22px] md:text-[26px]"
                  style={{
                    background:
                      "linear-gradient(90deg, #E53E0C 0%, #F97316 55%, #FB923C 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Welcome back, Turjo!
                </h2>
                <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-500 mt-0.5">
                  Ready to continue your learning journey?
                </p>
              </div>
            </div>
            {/* Button - below the paragraph (outside the flex row) */}
            <div className="mt-3">
              <button
                onClick={() =>
                  navigate("/teacher/create-course/basic-info?from=dashboard")
                }
                className="flex items-center cursor-pointer gap-1.5 bg-[#1B2E2B] text-white px-4 py-2 text-[13px] sm:px-5 sm:py-2.5 sm:text-[14px] rounded-xl font-semibold hover:bg-[#243d39] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] w-full sm:w-auto justify-center"
              >
                Create Course <Plus size={14} className="sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ── Stats Cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {statsData.map((stat: StatItem) => (
            <StatsCard key={stat.id} {...stat} />
          ))}
        </div>

        {/* ── Upcoming Lessons + Weekly Lessons ── */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-5">
          <div className="w-full lg:w-[50%] bg-white rounded-2xl p-4 sm:p-5 md:p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4 sm:mb-5">
              <h3 className="text-[14px] sm:text-[15px] md:text-[16px] font-semibold text-gray-900">
                Upcoming Lessons
              </h3>
              <button className="text-[12px] sm:text-[13px] font-medium text-orange-500 cursor-pointer hover:underline transition-opacity hover:opacity-75">
                View all
              </button>
            </div>
            <div className="space-y-2.5 sm:space-y-3">
              {upcomingLessons.map((lesson: UpcomingLesson) => (
                <UpcomingLessonItem key={lesson.id} {...lesson} />
              ))}
            </div>
          </div>

          <div className="w-full lg:w-[50%] bg-white rounded-2xl p-4 sm:p-5 md:p-6 border border-gray-100">
            <h3 className="text-[14px] sm:text-[15px] md:text-[16px] font-semibold text-gray-900 mb-4 sm:mb-5">
              Weekly Lessons
            </h3>
            <WeeklyLessonsChart data={weeklyData} />
          </div>
        </div>

        {/* ── Revenue Overview + Recent Activity ── */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-5">
          <div className="w-full lg:w-[60%] bg-white rounded-2xl p-4 sm:p-5 md:p-6 border border-gray-100">
            <div className="flex items-start justify-between mb-1">
              <div>
                <h3 className="text-[14px] sm:text-[15px] md:text-[16px] font-semibold text-gray-900">
                  Revenue Overview
                </h3>
                <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5">
                  Monthly earnings, Jan–Jun 2024
                </p>
              </div>
              <span className="text-[15px] sm:text-[17px] md:text-[18px] font-bold text-gray-900">
                $59,840
              </span>
            </div>
            <RevenueChart data={revenueData} />
          </div>

          <div className="w-full lg:w-[40%] bg-white rounded-2xl p-4 sm:p-5 md:p-6 border border-gray-100">
            <h3 className="text-[14px] sm:text-[15px] md:text-[16px] font-semibold text-gray-900 mb-4 sm:mb-5">
              Recent Activity
            </h3>
            <div className="space-y-2.5 sm:space-y-3">
              {recentActivities.map((activity: RecentActivity) => (
                <RecentActivityItem key={activity.id} {...activity} />
              ))}
            </div>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes floatBanner {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
      `}</style>
    </div>
  );
}
