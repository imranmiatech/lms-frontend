import { Video } from "lucide-react";

interface Lesson {
  id: number;
  title: string;
  date: string;
  status: "Completed" | "Live" | "Upcoming";
  attendant?: number;
}

const LESSONS: Lesson[] = [
  {
    id: 1,
    title: "Introduction & Setup",
    date: "Today, 2026 at 2:00 PM",
    status: "Completed",
    attendant: 16,
  },
  {
    id: 2,
    title: "Core Concepts Deep Dive",
    date: "Tomorrow, 2026 at 4:00 PM",
    status: "Live",
  },
  {
    id: 3,
    title: "Advanced Techniques",
    date: "Jun 27, 2026 at 2:00 PM",
    status: "Upcoming",
  },
  {
    id: 4,
    title: "Project Workshop",
    date: "Jun 27, 2026 at 2:00 PM",
    status: "Upcoming",
  },
];

function LessonStatusBadge({ status }: { status: Lesson["status"] }) {
  // কমন ক্লাস মোবাইলে ছোট এবং বড় স্ক্রিনে স্বাভাবিক রাখার জন্য
  const baseClasses =
    "flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-[11px] md:text-[12px] font-medium px-2 py-0.5 sm:px-3 sm:py-1 rounded-full whitespace-nowrap";

  if (status === "Completed") {
    return (
      <span className={`${baseClasses} text-gray-600 bg-gray-100`}>
        <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-gray-400" />
        Completed
      </span>
    );
  }
  if (status === "Live") {
    return (
      <span className={`${baseClasses} text-emerald-600 bg-emerald-50`}>
        <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        Live
      </span>
    );
  }
  return null;
}

export default function LessonsTab() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden divide-y divide-gray-100">
      {LESSONS.map((lesson) => (
        <div
          key={lesson.id}
          className="flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5 gap-3"
        >
          {/* Left: Title + Date */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-0.5 sm:mb-1">
              <p className="text-[13px] sm:text-[14px] md:text-[15px] font-semibold text-gray-900 truncate">
                {lesson.title}
              </p>
              {lesson.status !== "Upcoming" && (
                <LessonStatusBadge status={lesson.status} />
              )}
            </div>
            <p className="text-[11px] sm:text-[12px] md:text-[13px] text-gray-400">
              {lesson.date}
            </p>
          </div>

          {/* Right: Action / Status */}
          <div className="shrink-0">
            {lesson.status === "Completed" && lesson.attendant && (
              <span className="text-[11px] sm:text-[12px] md:text-[13px] text-gray-400 font-medium">
                {lesson.attendant}{" "}
                <span className="hidden xs:inline">attendants</span>
                <span className="xs:hidden inline">att.</span>
              </span>
            )}

            {lesson.status === "Live" && (
              <button className="flex items-center gap-1.5 sm:gap-2 bg-[#1A3C34] text-white px-3 py-2 sm:px-5 sm:py-2.5 rounded-lg sm:rounded-xl text-[12px] sm:text-[13px] md:text-[14px] font-semibold hover:bg-[#14302a] transition-all active:scale-95 shadow-sm">
                <Video size={14} className="sm:w-4 sm:h-4" />
                Join <span className="hidden sm:inline">now</span>
              </button>
            )}

            {lesson.status === "Upcoming" && (
              <span className="flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-[12px] md:text-[13px] text-purple-600 font-medium whitespace-nowrap">
                <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-purple-400" />
                Upcoming
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
