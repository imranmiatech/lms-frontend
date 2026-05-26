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
  if (status === "Completed") {
    return (
      <span className="flex items-center gap-1.5 text-[12px] font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
        Completed
      </span>
    );
  }
  if (status === "Live") {
    return (
      <span className="flex items-center gap-1.5 text-[12px] font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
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
          className="flex items-center justify-between px-6 py-5"
        >
          {/* Left: Title + Date */}
          <div>
            <div className="flex items-center gap-3 mb-1">
              <p className="text-[15px] font-semibold text-gray-900">
                {lesson.title}
              </p>
              {lesson.status !== "Upcoming" && (
                <LessonStatusBadge status={lesson.status} />
              )}
            </div>
            <p className="text-[13px] text-gray-400">{lesson.date}</p>
          </div>

          {/* Right: Action / Status */}
          <div className="shrink-0">
            {lesson.status === "Completed" && lesson.attendant && (
              <span className="text-[13px] text-gray-400">
                {lesson.attendant} attendant
              </span>
            )}
            {lesson.status === "Live" && (
              <button className="flex items-center gap-2 bg-[#1A3C34] text-white px-5 py-2.5 rounded-xl text-[14px] font-semibold hover:bg-[#14302a] transition-colors">
                <Video size={16} />
                Join now
              </button>
            )}
            {lesson.status === "Upcoming" && (
              <span className="flex items-center gap-1.5 text-[13px] text-purple-500">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                Up coming
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
