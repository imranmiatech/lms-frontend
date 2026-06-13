// components/TeacherDashboard/dashboard/RecentActivityItem.tsx

import type { RecentActivity } from "@/redux/features/TeacherDashApi/Dashboard/dashboardTypes";

interface RecentActivityItemProps {
  activity: RecentActivity;
}

export default function RecentActivityItem({
  activity,
}: RecentActivityItemProps) {
  const { title, subtitle, time } = activity;

  return (
    <div
      className="
        p-3 rounded-xl border border-gray-100
        bg-[#F5F9FA]
        hover:bg-[#EBF3F5]
        transition-all duration-200
        hover:shadow-sm
        hover:-translate-y-0.5
        cursor-default
      "
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[12px] sm:text-[13px] font-semibold text-gray-900 truncate">
            {title}
          </p>
          <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 truncate">
            {subtitle}
          </p>
        </div>
        <span className="text-[10px] sm:text-[11px] text-gray-400 whitespace-nowrap shrink-0 mt-0.5">
          {time}
        </span>
      </div>
    </div>
  );
}
