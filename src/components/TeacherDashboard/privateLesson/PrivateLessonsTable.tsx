import { useState, useCallback, useRef } from "react";
import {
  Eye,
  Pencil,
  Trash2,
  CheckCircle,
  Search,
  ChevronDown,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import StatusBadge from "../privateLesson/StatusBadge";
import { useGetPrivateLessonsQuery } from "../../../redux/features/TeacherDashApi/Lesson/lessonApi";
import type {
  PrivateLesson,
  GetPrivateLessonsParams,
} from "../../../redux/features/TeacherDashApi/Lesson/lessonTypes";

// ─── Extended API shape ───────────────────────────────────────────────────────
// PrivateLesson type may not reflect the actual nested API response.
// We extend it here so TypeScript knows about the real shape.

interface PrivateLessonExtended extends PrivateLesson {
  student?: {
    name?: string;
    email?: string;
  };
  dateTime?: {
    startsAt?: string;
    endsAt?: string;
    date?: string;
    time?: string;
  };
}

// ─── Constants ────────────────────────────────────────────────────────────────

const STATUS_FILTER_OPTIONS: {
  label: string;
  value: NonNullable<GetPrivateLessonsParams["status"]>;
}[] = [
  { label: "All", value: "all" },
  { label: "Live", value: "Live" },
  { label: "Upcoming", value: "Upcoming" },
  { label: "Completed", value: "Completed" },
  { label: "Cancelled", value: "Cancelled" },
];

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
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [status, setStatus] =
    useState<NonNullable<GetPrivateLessonsParams["status"]>>("all");
  const [page, setPage] = useState<number>(1);
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);

  // ── Modal state ──
  const [selectedLesson, setSelectedLesson] = useState<PrivateLesson | null>(
    null,
  );
  const [joinedLessons, setJoinedLessons] = useState<Set<string>>(new Set());

  // ── Debounce ──
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setDebouncedSearch(value);
      setPage(1);
    }, 400);
  }, []);

  // ── RTK Query ──
  const { data, isLoading, isFetching, isError } = useGetPrivateLessonsQuery({
    page,
    limit: 5,
    status,
    search: debouncedSearch.trim() || undefined,
  });

  const lessons: PrivateLessonExtended[] = (data?.data ??
    []) as PrivateLessonExtended[];
  const meta = data?.meta;

  const showPagination = meta && meta.totalPages > 1;

  // ── Handlers ──
  const handleStatusSelect = (
    value: NonNullable<GetPrivateLessonsParams["status"]>,
  ) => {
    setStatus(value);
    setPage(1);
    setShowFilterDropdown(false);
  };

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
      <div className="flex flex-col sm:flex-row items-start sm:items-stretch gap-3">
        {/* Search */}
        <div className="w-full sm:flex-1 bg-white rounded-2xl border border-gray-200 shadow-sm p-2 md:p-2.5 flex items-center">
          <div className="flex-1 flex items-center gap-2 bg-[#F9FAFB] px-3 py-2 rounded-xl border border-transparent focus-within:border-gray-200 transition-all">
            <Search size={15} className="text-gray-400 shrink-0" />
            <input
              type="text"
              placeholder="Search by student name or lesson"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="flex-1 text-[12px] md:text-[14px] text-gray-700 outline-none placeholder-gray-400 bg-transparent"
            />
            {isFetching && !isLoading && (
              <Loader2
                size={14}
                className="text-gray-400 animate-spin shrink-0"
              />
            )}
          </div>
        </div>

        {/* Status filter */}
        <div className="relative bg-white rounded-2xl border border-gray-200 shadow-sm p-2 md:p-2.5 flex items-center w-fit">
          <button
            onClick={() => setShowFilterDropdown((prev) => !prev)}
            className="flex items-center gap-1.5 border border-gray-200 rounded-xl px-3 py-1.5 md:px-4 md:py-2 cursor-pointer text-[12px] md:text-[14px] text-gray-700 whitespace-nowrap bg-white hover:bg-gray-50 transition-colors"
          >
            {STATUS_FILTER_OPTIONS.find((o) => o.value === status)?.label ??
              "All"}
            <ChevronDown
              size={14}
              className={`text-gray-500 transition-transform duration-200 ${showFilterDropdown ? "rotate-180" : ""}`}
            />
          </button>

          <AnimatePresence>
            {showFilterDropdown && (
              <motion.ul
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10 py-1 min-w-[140px]"
              >
                {STATUS_FILTER_OPTIONS.map((opt) => (
                  <li key={opt.value}>
                    <button
                      onClick={() => handleStatusSelect(opt.value)}
                      className={`w-full text-left px-4 py-2 text-[13px] hover:bg-gray-50 transition-colors ${
                        status === opt.value
                          ? "text-blue-600 font-semibold"
                          : "text-gray-700"
                      }`}
                    >
                      {opt.label}
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Table ── */}
      <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-100">
        <table className="w-full text-sm" style={{ minWidth: "700px" }}>
          <thead>
            <tr className="bg-[#F9FAFB] border-b border-gray-100">
              {[
                "User Name",
                "Lessons",
                "Date & Time",
                "Duration",
                "Status",
                "Action",
              ].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 sm:px-6 py-3 sm:py-4 text-[11px] sm:text-[13px] font-semibold text-gray-500 whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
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
                  colSpan={6}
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
                  colSpan={6}
                  className="text-center py-12 text-[13px] sm:text-[14px] text-gray-400"
                >
                  No lessons found.
                </td>
              </tr>
            )}

            {/* Data rows */}
            {!isLoading &&
              !isError &&
              lessons.map((lesson: PrivateLessonExtended, index: number) => {
                const isJoined = joinedLessons.has(lesson.id);

                // ── duration ──
                const durationObj = lesson.duration as unknown as {
                  label?: string;
                  minutes?: number;
                  sessionCount?: number;
                };
                const durationLabel =
                  durationObj?.label ||
                  (durationObj?.minutes ? `${durationObj.minutes} min` : "N/A");

                // ── student info ──
                const studentName =
                  lesson.student?.name ?? lesson.userName ?? "—";
                const studentEmail =
                  lesson.student?.email ?? lesson.email ?? "—";

                // ── lesson name / type ──
                const lessonName = lesson.lessonName ?? "—";
                const lessonType = lesson.lessonType ?? "";

                // ── date & time ──
                const dateDisplay = lesson.dateTime?.startsAt
                  ? formatDate(lesson.dateTime.startsAt)
                  : (lesson.date ?? "—");

                const timeDisplay = lesson.dateTime?.startsAt
                  ? formatTime(
                      lesson.dateTime.startsAt,
                      lesson.dateTime.endsAt ?? "",
                    )
                  : (lesson.time ?? "—");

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
                        {studentName}
                      </p>
                      <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                        {studentEmail}
                      </p>
                    </td>

                    {/* Lesson */}
                    <td className="px-4 py-3 sm:py-4">
                      <p className="text-[12px] sm:text-[14px] font-medium text-gray-800 leading-tight whitespace-nowrap">
                        {lessonName}
                      </p>
                      {lessonType && (
                        <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                          {lessonType}
                        </p>
                      )}
                    </td>

                    {/* Date & Time */}
                    <td className="px-4 py-3 sm:py-4">
                      <p className="text-[12px] sm:text-[14px] font-medium text-gray-800 leading-tight whitespace-nowrap">
                        {dateDisplay}
                      </p>
                      <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                        {timeDisplay}
                      </p>
                    </td>

                    {/* Duration */}
                    <td className="px-4 py-3 sm:py-4">
                      <span className="text-[12px] sm:text-[14px] font-medium text-gray-800 whitespace-nowrap">
                        {durationLabel}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3 sm:py-4">
                      <StatusBadge
                        status={lesson.status}
                        isLive={lesson.isLive}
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

                        {lesson.isLive &&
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
                  You are about to join the live session for{" "}
                  <span className="font-semibold text-gray-700">
                    {selectedLesson.lessonName ?? "this lesson"}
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
