// TeacherDashboardPage.tsx
import { useNavigate } from "react-router-dom";
import { Plus, BookOpen, DollarSign, Users, Calendar } from "lucide-react";
import StatsCard from "../../components/TeacherDashboard/dashboard/StatsCard";
import UpcomingLessonItem from "../../components/TeacherDashboard/dashboard/UpcomingLessonItem";
import WeeklyLessonsChart from "../../components/TeacherDashboard/dashboard/WeeklyLessonsChart";
import RevenueChart from "../../components/TeacherDashboard/dashboard/RevenueChart";
import RecentActivityItem from "../../components/TeacherDashboard/dashboard/RecentActivityItem";

import { useGetTutorHomeQuery } from "@/redux/features/TeacherDashApi/Dashboard/dashboardApi";

export default function TeacherDashboardPage() {
  const navigate = useNavigate();

  const { data, isLoading, isError } = useGetTutorHomeQuery();

  // ── Cards ──────────────────────────────────────────────────────────────
  const cards = data?.cards;
  const statsCards = cards
    ? [
        {
          id: "todays-lessons",
          label: "Today's Lessons",
          value: String(cards.todaysLessons.count),
          change:
            cards.todaysLessons.changeFromYesterday !== 0
              ? `${cards.todaysLessons.changeFromYesterday > 0 ? "+" : ""}${cards.todaysLessons.changeFromYesterday} from yesterday`
              : "No change from yesterday",
          icon: Calendar,
          iconBg: "bg-blue-50",
          iconColor: "text-blue-500",
        },
        {
          id: "weekly-revenue",
          label: "Weekly Revenue",
          value: `$${cards.weeklyRevenue.amount.toLocaleString()}`,
          change:
            cards.weeklyRevenue.changePercentage !== 0
              ? `${cards.weeklyRevenue.changePercentage > 0 ? "+" : ""}${cards.weeklyRevenue.changePercentage}% this week`
              : "No change this week",
          icon: DollarSign,
          iconBg: "bg-green-50",
          iconColor: "text-green-500",
        },
        {
          id: "active-courses",
          label: "Active Courses",
          value: String(cards.activeCourses.count),
          icon: BookOpen,
          iconBg: "bg-orange-50",
          iconColor: "text-orange-500",
        },
        {
          id: "total-students",
          label: "Total Students",
          value: String(cards.totalStudents.count),
          change:
            cards.totalStudents.changeThisMonth !== 0
              ? `+${cards.totalStudents.changeThisMonth} this month`
              : "No new students this month",
          icon: Users,
          iconBg: "bg-purple-50",
          iconColor: "text-purple-500",
        },
      ]
    : [];

  const upcomingLessons = (data?.upcomingLessons ?? []).slice(0, 3);
  const weeklyLessons = data?.weeklyLessons ?? [];
  const revenueOverview = data?.revenueOverview;
  const recentActivity = data?.recentActivity ?? [];
  const welcome = data?.welcome;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500 text-sm">
        Failed to load dashboard data. Please try again.
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#F9FAFB]">
      <main className="flex-1 space-y-4 sm:space-y-5 lg:space-y-6">
        {/* Welcome Banner */}
        <div
          className="bg-[#EDEEF0] rounded-2xl px-4 py-4 sm:px-5 sm:py-4 md:px-6 md:py-5 group transition-shadow duration-300 hover:shadow-md"
          style={{ animation: "floatBanner 4s ease-in-out infinite" }}
        >
          {/* Desktop */}
          <div className="hidden lg:flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-[72px] md:h-[72px] rounded-xl overflow-hidden bg-orange-100 shrink-0">
                <img
                  src={welcome?.image ?? "/p1.jpg"}
                  alt={welcome?.name ?? "Tutor"}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/p1.jpg";
                  }}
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
                  Welcome back, {welcome?.name ?? "Tutor"}!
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

          {/* Mobile */}
          <div className="block lg:hidden">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden bg-orange-100 shrink-0">
                <img
                  src={welcome?.image ?? "/p1.jpg"}
                  alt={welcome?.name ?? "Tutor"}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/p1.jpg";
                  }}
                />
              </div>
              <div className="min-w-0 flex-1">
                <h2
                  className="font-bold leading-tight truncate text-[18px] sm:text-[22px]"
                  style={{
                    background:
                      "linear-gradient(90deg, #E53E0C 0%, #F97316 55%, #FB923C 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Welcome back, {welcome?.name ?? "Tutor"}!
                </h2>
                <p className="text-[12px] sm:text-[13px] text-gray-500 mt-0.5">
                  Ready to continue your learning journey?
                </p>
              </div>
            </div>
            <div className="mt-3">
              <button
                onClick={() =>
                  navigate("/teacher/create-course/basic-info?from=dashboard")
                }
                className="flex items-center cursor-pointer gap-1.5 bg-[#1B2E2B] text-white px-3.5 py-2 sm:px-5 sm:py-2.5 text-[12px] sm:text-[14px] rounded-xl font-semibold hover:bg-[#243d39] transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] w-fit shadow-sm"
              >
                Create Course <Plus size={14} className="sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {statsCards.map((stat) => (
            <StatsCard key={stat.id} {...stat} />
          ))}
        </div>

        {/* Upcoming Lessons + Weekly Chart */}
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
              {upcomingLessons.length > 0 ? (
                upcomingLessons.map((lesson) => (
                  <UpcomingLessonItem key={lesson.id} lesson={lesson} />
                ))
              ) : (
                <p className="text-sm text-gray-400 italic">
                  No upcoming lessons.
                </p>
              )}
            </div>
          </div>

          <div className="w-full lg:w-[50%] bg-white rounded-2xl p-4 sm:p-5 md:p-6 border border-gray-100">
            <h3 className="text-[14px] sm:text-[15px] md:text-[16px] font-semibold text-gray-900 mb-4 sm:mb-5">
              Weekly Lessons
            </h3>
            <WeeklyLessonsChart data={weeklyLessons} />
          </div>
        </div>

        {/* Revenue + Recent Activity */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-5">
          <div className="w-full lg:w-[60%] bg-white rounded-2xl p-4 sm:p-5 md:p-6 border border-gray-100">
            <div className="flex items-start justify-between mb-1">
              <div>
                <h3 className="text-[14px] sm:text-[15px] md:text-[16px] font-semibold text-gray-900">
                  Revenue Overview
                </h3>
                <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5">
                  {revenueOverview?.period ?? "Monthly earnings"}
                </p>
              </div>
              <span className="text-[15px] sm:text-[17px] md:text-[18px] font-bold text-gray-900">
                $
                {(revenueOverview?.data ?? [])
                  .reduce((s, d) => s + d.amount, 0)
                  .toLocaleString()}
              </span>
            </div>
            <RevenueChart
              data={revenueOverview?.data ?? []}
              period={revenueOverview?.period}
            />
          </div>

          <div className="w-full lg:w-[40%] bg-white rounded-2xl p-4 sm:p-5 md:p-6 border border-gray-100">
            <h3 className="text-[14px] sm:text-[15px] md:text-[16px] font-semibold text-gray-900 mb-4 sm:mb-5">
              Recent Activity
            </h3>
            <div className="space-y-2.5 sm:space-y-3">
              {recentActivity.length > 0 ? (
                recentActivity.map((activity) => (
                  <RecentActivityItem key={activity.id} activity={activity} />
                ))
              ) : (
                <p className="text-sm text-gray-400 italic">
                  No recent activity.
                </p>
              )}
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
