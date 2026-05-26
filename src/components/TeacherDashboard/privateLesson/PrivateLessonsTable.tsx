import { Eye, Pencil, Trash2 } from "lucide-react";
import type { Lesson } from "@/pages/teacher/PrivateLessonsPage";
import StatusBadge from "../privateLesson/StatusBadge";

interface PrivateLessonsTableProps {
  lessons: Lesson[];
}

export default function PrivateLessonsTable({
  lessons,
}: PrivateLessonsTableProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-1 xl:grid-cols-4 gap-5">
      <div className="xl:col-span-4 w-full">
        <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-100">
          <table className="min-w-[800px] w-full text-sm">
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-gray-100">
                <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500">
                  User Name
                </th>
                <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500">
                  Lessons
                </th>
                <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500">
                  Date &amp; Time
                </th>
                <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500">
                  Duration
                </th>
                <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500">
                  Status
                </th>
                <th className="text-left px-4 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500">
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
                lessons.map((lesson, index) => (
                  <tr
                    key={lesson.id}
                    className={`border-b border-gray-100 hover:bg-[#FAFBFC] transition-colors ${
                      index === lessons.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    {/* User Name */}
                    <td className="px-4 sm:px-6 py-3 sm:py-4">
                      <div>
                        <p className="text-[12px] sm:text-[14px] font-semibold text-gray-900 leading-tight">
                          {lesson.userName}
                        </p>
                        <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                          {lesson.email}
                        </p>
                      </div>
                    </td>

                    {/* Lessons */}
                    <td className="px-4 py-3 sm:py-4">
                      <div>
                        <p className="text-[12px] sm:text-[14px] font-medium text-gray-800 leading-tight">
                          {lesson.lessonName}
                        </p>
                        <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                          {lesson.lessonType}
                        </p>
                      </div>
                    </td>

                    {/* Date & Time */}
                    <td className="px-4 py-3 sm:py-4">
                      <div>
                        <p className="text-[12px] sm:text-[14px] font-medium text-gray-800 leading-tight">
                          {lesson.date}
                        </p>
                        <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                          {lesson.time}
                        </p>
                      </div>
                    </td>

                    {/* Duration */}
                    <td className="px-4 py-3 sm:py-4">
                      <span className="text-[12px] sm:text-[14px] font-medium text-gray-800">
                        {lesson.duration}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3 sm:py-4">
                      <StatusBadge
                        status={lesson.status}
                        isLive={lesson.isLive}
                      />
                    </td>

                    {/* Action */}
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
                        {lesson.isLive && (
                          <button className="ml-1 bg-[#F97316] hover:bg-[#ea6c0c] text-white text-[11px] sm:text-[13px] font-semibold px-3 sm:px-5 py-1.5 sm:py-2 rounded-xl cursor-pointer transition-colors">
                            Join
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
