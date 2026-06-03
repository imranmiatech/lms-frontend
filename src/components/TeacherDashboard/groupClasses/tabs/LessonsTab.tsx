import React, { useState } from "react";
import { Video, X, CheckCircle2 } from "lucide-react"; // CheckCircle2 আইকন যোগ করা হয়েছে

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

function LessonStatusBadge({ status }: { status: "Completed" | "Live" }) {
  const baseClasses =
    "flex items-center gap-1.5 text-[11px] md:text-[12px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap";
  if (status === "Completed") {
    return (
      <span className={`${baseClasses} text-gray-600 bg-gray-100`}>
        <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
        Completed
      </span>
    );
  }
  return (
    <span className={`${baseClasses} text-emerald-600 bg-emerald-50`}>
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
      Live
    </span>
  );
}

export default function LessonsTab() {
  // কোন ক্লাসে জয়েন করা হয়েছে তার আইডি সেভ করার জন্য স্টেট
  const [joinedLessonIds, setJoinedLessonIds] = useState<number[]>([]);
  // বর্তমানে কোন লেসনটি পপআপে সিলেক্ট করা হয়েছে
  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null);

  const handleJoinConfirm = () => {
    if (selectedLessonId !== null) {
      setJoinedLessonIds((prev) => [...prev, selectedLessonId]);
      setSelectedLessonId(null);
      // এখানে আপনি চাইলে রিডাইরেক্ট লজিক দিতে পারেন
    }
  };

  return (
    <div className="relative">
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden divide-y divide-gray-100">
        {LESSONS.map((lesson) => {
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
                  {lesson.status !== "Upcoming" && (
                    <div className="ml-6 sm:ml-12 md:ml-16">
                      <LessonStatusBadge
                        status={lesson.status as "Completed" | "Live"}
                      />
                    </div>
                  )}
                </div>
                <p className="text-[12px] md:text-[13px] text-gray-400">
                  {lesson.date}
                </p>
              </div>

              {/* Right Side / Buttons */}
              <div className="shrink-0">
                {lesson.status === "Completed" && lesson.attendant && (
                  <span className="text-[12px] md:text-[13px] text-gray-400 font-medium">
                    {lesson.attendant}{" "}
                    <span className="hidden sm:inline">attendants</span>
                    <span className="sm:hidden">att.</span>
                  </span>
                )}

                {lesson.status === "Live" && (
                  <>
                    {isJoined ? (
                      // Joined বাটন (স্টেট চেঞ্জ হওয়ার পর এটি দেখাবে)
                      <button className="flex items-center gap-2 bg-gray-100 text-gray-500 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-[13px] md:text-[14px] font-semibold cursor-default border border-gray-200">
                        <CheckCircle2 size={16} className="text-emerald-500" />
                        Joined
                      </button>
                    ) : (
                      // Join Now বাটন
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

                {lesson.status === "Upcoming" && (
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

      {/* --- Modal Pop-up --- */}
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
