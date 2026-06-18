import { useState } from "react";
import { Eye, Pencil, Trash2, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import StatusBadge from "../privateLesson/StatusBadge";
import { useGetPrivateLessonsQuery } from "../../../redux/features/TeacherDashApi/Lesson/lessonApi";
import type {
  PrivateLesson,
  GetPrivateLessonsParams,
} from "../../../redux/features/TeacherDashApi/Lesson/lessonTypes";

// ─── Constants ────────────────────────────────────────────────────────────────

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(iso: string): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(startsAt: string, endsAt: string): string {
  if (!startsAt) return "—";
  const fmt = (iso: string) =>
    new Date(iso).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  return endsAt ? `${fmt(startsAt)} – ${fmt(endsAt)}` : fmt(startsAt);
}

// ─── Skeleton row ─────────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <tr className="animate-pulse border-b border-gray-100">
      <td className="px-4 sm:px-6 py-4">
        <div className="space-y-1.5">
          <div className="h-3 w-28 bg-gray-200 rounded" />
          <div className="h-2.5 w-36 bg-gray-100 rounded" />
        </div>
      </td>
      {[0, 1, 2, 3].map((i) => (
        <td key={i} className="px-4 py-4">
          <div className="h-3 w-20 bg-gray-200 rounded" />
        </td>
      ))}
      <td className="px-4 py-4">
        <div className="flex gap-2">
          <div className="h-7 w-7 bg-gray-100 rounded-lg" />
          <div className="h-7 w-7 bg-gray-100 rounded-lg" />
          <div className="h-7 w-7 bg-gray-100 rounded-lg" />
        </div>
      </td>
    </tr>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function PrivateLessonsTable() {
  // ── Filter / search state ──

  const [status] =
    useState<NonNullable<GetPrivateLessonsParams["status"]>>("all");
  const [page, setPage] = useState<number>(1);

  // ── Modal state ──
  const [selectedLesson, setSelectedLesson] = useState<PrivateLesson | null>(
    null,
  );
  const [joinedLessons, setJoinedLessons] = useState<Set<string>>(new Set());

  // ── RTK Query ──
  const { data, isLoading, isError } = useGetPrivateLessonsQuery({
    page,
    limit: 5,
    status,
    search: undefined,
  });

  const lessons: PrivateLesson[] = data?.data ?? [];
  const meta = data?.meta;
  const showPagination = meta && meta.totalPages > 1;

  // ── Handlers ──

  const handleJoinConfirm = () => {
    if (selectedLesson) {
      setJoinedLessons((prev) => new Set(prev).add(selectedLesson.id));
      setSelectedLesson(null);
    }
  };

  // ─── Render ───────────────────────────────────────────────────────────────

  return (
    <div className="w-full space-y-4">
      {/* ── Search & Filter bar ── */}

      {/* ── Table ── */}
      <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-100">
        <table className="w-full text-sm" style={{ minWidth: "700px" }}>
          <thead>
            <tr className="bg-[#F9FAFB] border-b border-gray-100">
              {["User Name", "Date & Time", "Duration", "Status", "Action"].map(
                (h) => (
                  <th
                    key={h}
                    className="text-left px-4 sm:px-6 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap"
                  >
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>

          <tbody>
            {/* Loading */}
            {isLoading &&
              Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}

            {/* Error */}
            {isError && !isLoading && (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-12 text-[13px] text-red-400"
                >
                  Failed to load lessons. Please try again.
                </td>
              </tr>
            )}

            {/* Empty */}
            {!isLoading && !isError && lessons.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-12 text-[13px] sm:text-[14px] text-gray-400"
                >
                  No lessons found.
                </td>
              </tr>
            )}

            {/* Data rows */}
            {!isLoading &&
              !isError &&
              lessons.map((lesson: PrivateLesson, index: number) => {
                const isJoined = joinedLessons.has(lesson.id);

                return (
                  <tr
                    key={lesson.id}
                    className={`border-b border-gray-100 hover:bg-[#FAFBFC] transition-colors ${
                      index === lessons.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    {/* User */}
                    <td className="px-4 sm:px-6 py-3 sm:py-4">
                      <p className="text-[12px] sm:text-[14px] font-semibold text-gray-900 leading-tight whitespace-nowrap">
                        {lesson.student.name ?? "—"}
                      </p>
                      <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                        {lesson.student.email ?? "—"}
                      </p>
                    </td>

                    {/* Date & Time */}
                    <td className="px-4 py-3 sm:py-4">
                      <p className="text-[12px] sm:text-[14px] font-medium text-gray-800 leading-tight whitespace-nowrap">
                        {formatDate(lesson.dateTime.startsAt)}
                      </p>
                      <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                        {formatTime(
                          lesson.dateTime.startsAt,
                          lesson.dateTime.endsAt,
                        )}
                      </p>
                    </td>

                    {/* Duration */}
                    <td className="px-4 py-3 sm:py-4">
                      <span className="text-[12px] sm:text-[14px] font-medium text-gray-800 whitespace-nowrap">
                        {lesson.duration.label ??
                          `${lesson.duration.minutes} min`}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3 sm:py-4">
                      <StatusBadge
                        status={lesson.status}
                        canJoin={lesson.canJoin}
                      />
                    </td>

                    {/* Actions */}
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
              })}
          </tbody>
        </table>
      </div>

      {/* ── Pagination ── */}
      {showPagination && (
        <div className="flex items-center justify-between px-1 pb-2">
          <p className="text-[12px] text-gray-500">
            Showing {meta.from}–{meta.to} of {meta.total} lessons
          </p>
          <div className="flex items-center gap-2">
            <button
              disabled={!meta.hasPreviousPage}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1.5 text-[12px] rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <span className="text-[12px] text-gray-500">
              {meta.page} / {meta.totalPages}
            </span>
            <button
              disabled={!meta.hasNextPage}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1.5 text-[12px] rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* ── Join Confirmation Modal ── */}
      <AnimatePresence>
        {selectedLesson && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, transition: { duration: 0.2 } }}
              exit={{ scale: 0.9, opacity: 0, transition: { duration: 0.15 } }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden"
            >
              <div className="p-6 text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-orange-100 mb-4">
                  <div className="h-3 w-3 rounded-full bg-orange-500 animate-pulse" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Want to join this lesson?
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  You are about to join a live session for{" "}
                  <span className="font-semibold text-gray-700">
                    {selectedLesson.student.name ?? "this student"}
                  </span>
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedLesson(null)}
                    className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-600 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleJoinConfirm}
                    className="flex-1 px-4 py-2.5 bg-[#F97316] text-white text-sm font-semibold rounded-xl hover:bg-[#ea6c0c] transition-colors shadow-sm shadow-orange-200 cursor-pointer"
                  >
                    Confirm Join
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
