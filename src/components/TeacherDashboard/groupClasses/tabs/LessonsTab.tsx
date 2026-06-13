import { useState } from "react";
import { Video, X, CheckCircle2, Loader2 } from "lucide-react";
import { useGetClassLessonsQuery } from "@/redux/features/TeacherDashApi/GroupClass/classApi";
import type {
  Lesson,
  LessonStatus,
} from "@/redux/features/TeacherDashApi/GroupClass/classTypes";

interface LessonsTabProps {
  courseId: string;
}

function LessonStatusBadge({ status }: { status: LessonStatus }) {
  const base =
    "flex items-center gap-1.5 text-[11px] md:text-[12px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap";

  if (status === "completed") {
    return (
      <span className={`${base} text-gray-600 bg-gray-100`}>
        <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
        Completed
      </span>
    );
  }
  if (status === "live") {
    return (
      <span className={`${base} text-emerald-600 bg-emerald-50`}>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        Live
      </span>
    );
  }
  return null;
}

function formatLessonDate(dateStr: string, timeStr: string): string {
  try {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    const isToday = date.toDateString() === today.toDateString();
    const isTomorrow = date.toDateString() === tomorrow.toDateString();

    const formatted = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const prefix = isToday ? "Today" : isTomorrow ? "Tomorrow" : formatted;
    return `${prefix} at ${timeStr}`;
  } catch {
    return `${dateStr} at ${timeStr}`;
  }
}

export default function LessonsTab({ courseId }: LessonsTabProps) {
  const { data, isLoading, isError } = useGetClassLessonsQuery(courseId);
  const [joinedLessonIds, setJoinedLessonIds] = useState<string[]>([]);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  const handleJoinConfirm = () => {
    if (selectedLessonId !== null) {
      setJoinedLessonIds((prev) => [...prev, selectedLessonId]);
      setSelectedLessonId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16 text-gray-400">
        <Loader2 size={24} className="animate-spin mr-2" />
        <span className="text-sm">Loading lessons...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-16 text-red-400 text-sm">
        Failed to load lessons. Please try again.
      </div>
    );
  }

  const lessons: Lesson[] = data?.data ?? [];

  return (
    <div className="relative">
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden divide-y divide-gray-100">
        {lessons.length === 0 && (
          <div className="text-center py-16 text-gray-400 text-sm italic">
            No lessons found.
          </div>
        )}

        {lessons.map((lesson) => {
          const isJoined = joinedLessonIds.includes(lesson.id);

          return (
            <div
              key={lesson.id}
              className="flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5 gap-4"
            >
              {/* Left Side */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center mb-1">
                  <p className="text-[14px] md:text-[15px] font-semibold text-gray-900 truncate">
                    {lesson.title}
                  </p>
                  {lesson.status !== "upcoming" && (
                    <div className="ml-6 sm:ml-12 md:ml-16">
                      <LessonStatusBadge status={lesson.status} />
                    </div>
                  )}
                </div>
                <p className="text-[12px] md:text-[13px] text-gray-400">
                  {formatLessonDate(lesson.date, lesson.time)}
                </p>
              </div>

              {/* Right Side */}
              <div className="shrink-0">
                {lesson.status === "completed" && lesson.attendant !== null && (
                  <span className="text-[12px] md:text-[13px] text-gray-400 font-medium">
                    {lesson.attendant}{" "}
                    <span className="hidden sm:inline">attendants</span>
                    <span className="sm:hidden">att.</span>
                  </span>
                )}

                {lesson.status === "live" && lesson.joinAvailable && (
                  <>
                    {isJoined ? (
                      <button className="flex items-center gap-2 bg-gray-100 text-gray-500 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-[13px] md:text-[14px] font-semibold cursor-default border border-gray-200">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        Joined
                      </button>
                    ) : (
                      <button
                        onClick={() => setSelectedLessonId(lesson.id)}
                        className="flex items-center gap-2 bg-[#1A3C34] text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-[13px] md:text-[14px] font-semibold hover:bg-[#14302a] transition-all active:scale-95 shadow-sm cursor-pointer"
                      >
                        <Video size={16} />
                        Join <span className="hidden sm:inline">now</span>
                      </button>
                    )}
                  </>
                )}

                {lesson.status === "live" && !lesson.joinAvailable && (
                  <span className="flex items-center gap-1.5 text-[12px] md:text-[13px] text-emerald-600 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live
                  </span>
                )}

                {lesson.status === "upcoming" && (
                  <span className="flex items-center gap-1.5 text-[12px] md:text-[13px] text-purple-600 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    Upcoming
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Join Confirmation Modal */}
      {selectedLessonId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedLessonId(null)}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm">
            <button
              onClick={() => setSelectedLessonId(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-emerald-100 text-emerald-600 mb-4">
                <Video size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Join Live Lesson?
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                Are you sure you want to join this live session now?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedLessonId(null)}
                  className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-xl font-medium cursor-pointer hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleJoinConfirm}
                  className="flex-1 px-4 py-2.5 bg-[#1A3C34] text-white rounded-xl font-medium cursor-pointer hover:bg-[#14302a]"
                >
                  Yes, Join
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
