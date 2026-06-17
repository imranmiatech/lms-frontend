import { useState } from "react";
import { Eye, Pencil, Trash2, CheckCircle } from "lucide-react";
import type { PrivateLesson } from "@/redux/features/TeacherDashApi/PrivateLessons/privateLessonsTypes";
import StatusBadge from "../privateLesson/StatusBadge";
import TeacherJoinLessonModal from "./TeacherJoinLessonModal";

interface PrivateLessonsTableProps {
  lessons: PrivateLesson[];
}

export default function PrivateLessonsTable({
  lessons,
}: PrivateLessonsTableProps) {
  const [selectedLesson, setSelectedLesson] = useState<PrivateLesson | null>(null);
  const [joinedLessons, setJoinedLessons] = useState<Set<string | number>>(new Set());
  const closeConfirmModal = () => setSelectedLesson(null);

  return (
    <div className="w-full">
      <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-100">
        <table className="w-full text-sm" style={{ minWidth: "700px" }}>
          <thead>
            <tr className="bg-[#F9FAFB] border-b border-gray-100">
              <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
                User Name
              </th>
              <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
                Lessons
              </th>
              <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
                Date &amp; Time
              </th>
              <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
                Duration
              </th>
              <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
                Status
              </th>
              <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {lessons.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-12 text-[13px] sm:text-[14px] text-gray-400"
                >
                  No lessons found.
                </td>
              </tr>
            ) : (
              lessons.map((lesson, index) => {
                const isJoined = joinedLessons.has(lesson.id);

                return (
                  <tr
                    key={lesson.id}
                    className={`border-b border-gray-100 hover:bg-[#FAFBFC] transition-colors ${
                      index === lessons.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <td className="px-4 sm:px-6 py-3 sm:py-4">
                      <div>
                        <p className="text-[12px] sm:text-[14px] font-semibold text-gray-900 leading-tight whitespace-nowrap">
                          {lesson.student?.name || "Unknown"}
                        </p>
                        <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                          {lesson.student?.email || ""}
                        </p>
                      </div>
                    </td>

                    <td className="px-4 py-3 sm:py-4">
                      <div>
                        <p className="text-[12px] sm:text-[14px] font-medium text-gray-800 leading-tight whitespace-nowrap">
                          Private Lesson
                        </p>
                        <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                          1-on-1 Session
                        </p>
                      </div>
                    </td>

                    <td className="px-4 py-3 sm:py-4">
                      <div>
                        <p className="text-[12px] sm:text-[14px] font-medium text-gray-800 leading-tight whitespace-nowrap">
                          {new Date(lesson.dateTime?.date || new Date()).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric"
                          })}
                        </p>
                        <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                          {new Date(lesson.dateTime?.startsAt || new Date()).toLocaleTimeString("en-US", {
                            hour: "numeric",
                            minute: "2-digit"
                          })}
                        </p>
                      </div>
                    </td>

                    <td className="px-4 py-3 sm:py-4">
                      <span className="text-[12px] sm:text-[14px] font-medium text-gray-800 whitespace-nowrap">
                        {lesson.duration?.label || `${lesson.duration?.minutes || 60} min`}
                      </span>
                    </td>

                    <td className="px-4 py-3 sm:py-4">
                      <StatusBadge
                        status={lesson.status === "upcoming" ? "Upcoming" : lesson.status === "live" ? "Live" : lesson.status === "completed" ? "Completed" : "Cancelled"}
                        isLive={lesson.status === "live"}
                      />
                    </td>

                    <td className="px-4 py-3 sm:py-4">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <button
                          title="View"
                          className="cursor-pointer text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100"
                        >
                          <Eye size={16} strokeWidth={1.75} />
                        </button>
                        <button
                          title="Edit"
                          className="cursor-pointer text-blue-400 hover:text-blue-600 transition-colors p-1 rounded-lg hover:bg-blue-50"
                        >
                          <Pencil size={15} strokeWidth={1.75} />
                        </button>
                        <button
                          title="Delete"
                          className="cursor-pointer text-red-400 hover:text-red-600 transition-colors p-1 rounded-lg hover:bg-red-50"
                        >
                          <Trash2 size={15} strokeWidth={1.75} />
                        </button>

                        {lesson.canJoin &&
                          (isJoined ? (
                            <div className="ml-1 flex items-center gap-1.5 bg-green-50 text-green-600 text-[11px] sm:text-[13px] font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl border border-green-200 whitespace-nowrap">
                              <CheckCircle size={13} strokeWidth={2} />
                              You're In!
                            </div>
                          ) : (
                            <button
                              onClick={() => setSelectedLesson(lesson)}
                              className="ml-1 bg-[#F97316] hover:bg-[#ea6c0c] text-white text-[11px] sm:text-[13px] font-semibold px-3 sm:px-5 py-1.5 sm:py-2 rounded-xl cursor-pointer transition-colors whitespace-nowrap"
                            >
                              Join
                            </button>
                          ))}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {selectedLesson && (
        <TeacherJoinLessonModal
          open={!!selectedLesson}
          onOpenChange={(open) => !open && setSelectedLesson(null)}
          lesson={selectedLesson}
        />
      )}
    </div>
  );
}
