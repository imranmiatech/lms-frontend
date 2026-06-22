// components/TeacherDashboard/dashboard/RecentActivityItem.tsx

import type { RecentActivity } from "@/redux/features/TeacherDashApi/Dashboard/dashboardTypes";

interface RecentActivityItemProps {
  activity: RecentActivity;
}

// Activity type to color accent mapping
const TYPE_ACCENT: Record<string, string> = {
  BOOKED_LESSON: "bg-green-400",
  CANCELLED_LESSON: "bg-red-400",
  NEW_STUDENT: "bg-blue-400",
  PAYMENT_RECEIVED: "bg-orange-400",
  COURSE_CREATED: "bg-purple-400",
};

export default function RecentActivityItem({
  activity,
}: RecentActivityItemProps) {
  // Use correct field names from API: description (not subtitle), timeAgo (not time)
  const { title, description, timeAgo, type, targetUrl } = activity;

  const accentColor = TYPE_ACCENT[type] ?? "bg-gray-400";

  const content = (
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
      <div className="flex items-start gap-3">
        {/* Type indicator dot */}
        <div className="shrink-0 mt-1.5">
          <div className={`w-2 h-2 rounded-full ${accentColor}`} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[12px] sm:text-[13px] font-semibold text-gray-900 truncate">
              {title}
            </p>
            {/* timeAgo from API — was previously called "time" */}
            <span className="text-[10px] sm:text-[11px] text-gray-400 whitespace-nowrap shrink-0 mt-0.5">
              {timeAgo}
            </span>
          </div>
          {/* description from API — was previously called "subtitle" */}
          <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 truncate">
            {description}
          </p>
        </div>
      </div>
    </div>
  );

  // If there's a targetUrl, wrap in an anchor tag
  if (targetUrl) {
    return (
      <a
        href={targetUrl}
        className="block"
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return content;
}
