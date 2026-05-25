import type { Lesson } from "@/pages/teacher/PrivateLessonsPage";

interface StatusBadgeProps {
  status: Lesson["status"];
  isLive?: boolean;
}

export default function StatusBadge({ status, isLive }: StatusBadgeProps) {
  if (status === "Live") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFF3E0] text-[#F97316] text-[12px] font-semibold">
        <span
          className={`w-1.5 h-1.5 rounded-full bg-[#F97316] ${isLive ? "animate-pulse" : ""}`}
        />
        Live
      </span>
    );
  }

  if (status === "Upcoming") {
    return (
      <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#EFF6FF] text-[#3B82F6] text-[12px] font-semibold">
        Upcoming
      </span>
    );
  }

  if (status === "Completed") {
    return (
      <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#F0FDF4] text-[#22C55E] text-[12px] font-semibold">
        Completed
      </span>
    );
  }

  if (status === "Cancelled") {
    return (
      <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#FFF1F2] text-[#F43F5E] text-[12px] font-semibold">
        Cancelled
      </span>
    );
  }

  return null;
}
