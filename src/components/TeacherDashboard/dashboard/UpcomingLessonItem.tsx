// components/TeacherDashboard/dashboard/UpcomingLessonItem.tsx

import type { UpcomingLesson } from "@/redux/features/TeacherDashApi/Dashboard/dashboardTypes";

const STATUS_STYLES: Record<
  string,
  { dot: string; text: string; label: string }
> = {
  upcoming: {
    dot: "bg-purple-400",
    text: "text-purple-500",
    label: "Upcoming",
  },
  ongoing: {
    dot: "bg-green-400",
    text: "text-green-500",
    label: "Live",
  },
  completed: {
    dot: "bg-gray-400",
    text: "text-gray-500",
    label: "Completed",
  },
  cancelled: {
    dot: "bg-red-400",
    text: "text-red-500",
    label: "Cancelled",
  },
};

interface UpcomingLessonItemProps {
  lesson: UpcomingLesson;
}

function formatDatetime(date: string, time: string): string {
  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return `${date} at ${time}`;
    const dateStr = d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    return `${dateStr} at ${time}`;
  } catch {
    return "TBD";
  }
}

export default function UpcomingLessonItem({
  lesson,
}: UpcomingLessonItemProps) {
  const { title, courseTitle, date, time, status } = lesson;
  const datetime = formatDatetime(date, time);
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.upcoming;

  return (
    <div
      className="
        flex items-center justify-between
        p-3 rounded-xl border border-gray-100 bg-white
        transition-all duration-200
        hover:bg-gray-50 hover:shadow-sm hover:-translate-y-0.5
        cursor-default
      "
    >
      <div className="flex items-start gap-2.5 min-w-0 flex-1">
        <div className="min-w-0">
          <p className="text-[13px] sm:text-[14px] font-medium text-gray-900 truncate">
            {title}
          </p>
          <p className="text-[10px] sm:text-[11px] text-orange-400 font-medium truncate mt-0.5">
            {courseTitle}
          </p>
          <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 truncate">
            {datetime}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0 ml-3">
        <div className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
        <span
          className={`text-[11px] sm:text-[12px] font-medium whitespace-nowrap ${style.text}`}
        >
          
          {status}
        </span>
      </div>
    </div>
  );
}
