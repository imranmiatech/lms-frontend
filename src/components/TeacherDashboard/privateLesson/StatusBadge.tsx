import type { LessonStatus } from "../../../redux/features/TeacherDashApi/Lesson/lessonTypes";

interface StatusBadgeProps {
  status: LessonStatus;
  canJoin?: boolean;
}

type StatusConfig = {
  bg: string;
  text: string;
  label: string;
  dot?: boolean;
};

const STATUS_CONFIG: Record<LessonStatus, StatusConfig> = {
  live: {
    bg: "bg-[#FFF3E0]",
    text: "text-[#F97316]",
    label: "Live",
    dot: true,
  },
  upcoming: { bg: "bg-[#EFF6FF]", text: "text-[#3B82F6]", label: "Upcoming" },
  completed: { bg: "bg-[#F0FDF4]", text: "text-[#22C55E]", label: "Completed" },
  cancelled: { bg: "bg-[#FFF1F2]", text: "text-[#F43F5E]", label: "Cancelled" },
};

export default function StatusBadge({ status, canJoin }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  if (!config) return null;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold ${config.bg} ${config.text}`}
    >
      {config.dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full bg-current ${
            canJoin ? "animate-pulse" : ""
          }`}
        />
      )}
      {config.label}
    </span>
  );
}
