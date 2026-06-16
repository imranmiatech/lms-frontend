import { Card, CardContent } from "@/components/ui/card";
import { FileText, BookOpen, Clock } from "lucide-react";

import { useGetStudentDashboardOverviewQuery } from "@/redux/features/studentDashboard/dashboard/dashboardApi";

export default function StatCards() {
  const { data: overviewData, isLoading } = useGetStudentDashboardOverviewQuery();
  const cards = overviewData?.data?.cards;

  const stats = [
    {
      title: "Total Lesson",
      value: isLoading ? "..." : cards?.totalLessons?.toString() || "0",
      subtitle: "",
      icon: <FileText size={20} className="text-blue-500" />,
      iconBg: "bg-blue-100",
    },
    {
      title: "Active Courses",
      value: isLoading ? "..." : cards?.activeCourses?.toString() || "0",
      subtitle: "",
      icon: <BookOpen size={20} className="text-purple-500" />,
      iconBg: "bg-purple-100",
    },
    {
      title: "Learned",
      value: isLoading ? "..." : `${cards?.learnedHours || 0}h`,
      subtitle: "",
      icon: <Clock size={20} className="text-green-600" />,
      iconBg: "bg-green-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className={`shadow-sm border-gray-100 rounded-2xl bg-white ${
            index === 2 ? "sm:col-span-2 lg:col-span-1" : ""
          }`}
        >
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-4 mb-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.iconBg}`}
              >
                {stat.icon}
              </div>
              <h3 className="font-semibold text-gray-700 text-[16px]">
                {stat.title}
              </h3>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900">
                {stat.value}
              </span>
              {stat.subtitle && (
                <span className="text-sm font-medium text-gray-400">
                  {stat.subtitle}
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
