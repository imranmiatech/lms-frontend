import { StudentCalendarResponse } from "@/redux/features/studentDashboard/dashboard/dashboardApi";

interface StatData {
  title: string;
  value: string;
  subtitle: string;
}

interface CalendarStatsProps {
  summary?: StudentCalendarResponse["data"]["summary"];
  isLoading?: boolean;
}

export default function CalendarStats({ summary, isLoading }: CalendarStatsProps) {
  const stats: StatData[] = [
    { 
      title: "This Week", 
      value: isLoading ? "..." : summary?.thisWeek.lessonsScheduled.toString() || "0", 
      subtitle: `/${summary?.thisWeek.label || "Lessons scheduled"}` 
    },
    { 
      title: "This Month", 
      value: isLoading ? "..." : summary?.thisMonth.lessonsScheduled.toString() || "0", 
      subtitle: `/${summary?.thisMonth.label || "Lessons scheduled"}` 
    },
    { 
      title: "Total Hours", 
      value: isLoading ? "..." : `${summary?.totalHours.hours || 0}h`, 
      subtitle: `/${summary?.totalHours.label || "This month"}` 
    },
    { 
      title: "Next Lesson", 
      value: isLoading ? "..." : summary?.nextLesson?.time || "None", 
      subtitle: `/${summary?.nextLesson?.label || "Today"}` 
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between"
        >
          <h3 className="text-[17px] font-medium text-[#374151] mb-6">
            {stat.title}
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-[32px] font-semibold text-[#111827] leading-none">
              {stat.value}
            </span>
            <span className="text-[14px] text-[#6B7280]">{stat.subtitle}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
