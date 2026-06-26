import { useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, Search, ChevronDown, MessageSquare, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import StatusBadge from "@/components/TeacherDashboard/privateLesson/StatusBadge";
import { useGetStudentPrivateLessonsQuery } from "@/redux/features/studentDashboard/privateLessons/privateLessonsApi";
import { useCreateConversationMutation } from "@/redux/features/chat/chatApi";
import { setActiveConversationId } from "@/redux/features/chat/chatSlice";
import { useAppDispatch } from "@/redux/hooks/redux-hook";
import type {
  StudentPrivateLesson,
  GetStudentPrivateLessonsParams,
} from "@/redux/features/studentDashboard/privateLessons/privateLessonsTypes";
import PrivateLessonDetailsModal from "./PrivateLessonDetailsModal";

// ─── Constants ────────────────────────────────────────────────────────────────
const STATUS_FILTER_OPTIONS: {
  label: string;
  value: NonNullable<GetStudentPrivateLessonsParams["status"]>;
}[] = [
  { label: "All", value: "all" },
  { label: "Live", value: "live" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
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
        </div>
      </td>
    </tr>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function PrivateLessonsTable() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [createConversation, { isLoading: isCreatingChat }] = useCreateConversationMutation();

  // ── Filter / search state ──
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [status, setStatus] =
    useState<NonNullable<GetStudentPrivateLessonsParams["status"]>>("all");
  const [page, setPage] = useState<number>(1);
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);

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
  const { data, isLoading, isFetching, isError } = useGetStudentPrivateLessonsQuery({
    page,
    limit: 10,
    status,
    search: debouncedSearch.trim() || undefined,
  });

  const lessons: StudentPrivateLesson[] = data?.data ?? [];
  const meta = data?.meta;
  const showPagination = meta && meta.totalPages > 1;

  // ── Modal State ──
  const [selectedLesson, setSelectedLesson] = useState<StudentPrivateLesson | null>(null);

  // ── Handlers ──
  const handleChatClick = async (tutorId: string) => {
    try {
      const conversation = await createConversation(tutorId).unwrap();
      dispatch(setActiveConversationId(conversation.id));
      navigate("/student/messages");
    } catch (err) {
      console.error("Failed to open chat:", err);
    }
  };

  const handleStatusSelect = (
    value: NonNullable<GetStudentPrivateLessonsParams["status"]>
  ) => {
    setStatus(value);
    setPage(1);
    setShowFilterDropdown(false);
  };

  const handleJoinClick = (lesson: StudentPrivateLesson) => {
    navigate(`/student/private-lessons/${lesson.paymentId}/preview`);
  };

  const handleViewDetails = (lesson: StudentPrivateLesson) => {
    setSelectedLesson(lesson);
  };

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
              placeholder="Search by tutor name or lesson"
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
            {STATUS_FILTER_OPTIONS.find((o) => o.value === status)?.label ?? "All"}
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
                          ? "text-[#185D4B] font-semibold"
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
                "Tutor Name",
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
                  No private lessons found.
                </td>
              </tr>
            )}

            {/* Data rows */}
            {!isLoading && !isError && lessons.length > 0 &&
              lessons.map((lesson: StudentPrivateLesson, index: number) => {
                const tutorName = lesson.tutor?.name ?? "—";
                const tutorEmail = lesson.tutor?.email ?? "—";

                const dateDisplay = lesson.dateTime?.startsAt
                  ? formatDate(lesson.dateTime.startsAt)
                  : "—";

                const timeDisplay = lesson.dateTime?.startsAt
                  ? formatTime(lesson.dateTime.startsAt, lesson.dateTime.endsAt)
                  : "—";

                const durationLabel = lesson.duration?.label || 
                  (lesson.duration?.minutes ? `${lesson.duration.minutes} min` : "N/A");

                return (
                  <tr
                    key={lesson.id}
                    className={`border-b border-gray-100 hover:bg-[#FAFBFC] transition-colors ${
                      index === lessons.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    {/* Tutor */}
                    <td className="px-4 sm:px-6 py-3 sm:py-4">
                      <p className="text-[12px] sm:text-[14px] font-semibold text-gray-900 leading-tight whitespace-nowrap">
                        {tutorName}
                      </p>
                      <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                        {tutorEmail}
                      </p>
                    </td>

                    {/* Lesson Type */}
                    <td className="px-4 py-3 sm:py-4">
                      <p className="text-[12px] sm:text-[14px] font-medium text-gray-800 leading-tight whitespace-nowrap">
                        Private Lesson
                      </p>
                      <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 leading-tight">
                        1-on-1 Session
                      </p>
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
                        canJoin={lesson.canJoin}
                      />
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3 sm:py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewDetails(lesson)}
                          title="View Details"
                          className="cursor-pointer text-gray-400 hover:text-[#185D4B] transition-colors p-1.5 rounded-lg hover:bg-[#EAF4EF]"
                        >
                          <Eye size={16} strokeWidth={1.75} />
                        </button>

                        <button
                          title="Message tutor"
                          onClick={() => handleChatClick(lesson.tutor.id)}
                          disabled={isCreatingChat}
                          className="cursor-pointer text-blue-400 hover:text-blue-600 transition-colors p-1.5 rounded-lg hover:bg-blue-50 disabled:opacity-50"
                        >
                          {isCreatingChat ? (
                            <Loader2 size={16} className="animate-spin" />
                          ) : (
                            <MessageSquare size={16} strokeWidth={1.75} />
                          )}
                        </button>

                        {lesson.canJoin && (
                          <button
                            onClick={() => handleJoinClick(lesson)}
                            className="ml-2 bg-[#13322B] hover:bg-[#0e2520] text-white text-[11px] sm:text-[13px] font-semibold px-4 py-1.5 sm:py-2 rounded-xl cursor-pointer transition-colors whitespace-nowrap shadow-sm shadow-[#13322B]/20"
                          >
                            Join
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      {/* ── Pagination ── */}
      {showPagination && meta && (
        <div className="flex items-center justify-between px-1 pb-2">
          <p className="text-[12px] text-gray-500">
            Showing {meta.from}–{meta.to} of {meta.total} lessons
          </p>
          <div className="flex items-center gap-2">
            <button
              disabled={!meta.hasPreviousPage}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1.5 text-[12px] rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              Previous
            </button>
            <span className="text-[12px] text-gray-500">
              {meta.page} / {meta.totalPages}
            </span>
            <button
              disabled={!meta.hasNextPage}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1.5 text-[12px] rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* ── Details Modal ── */}
      <PrivateLessonDetailsModal
        lesson={selectedLesson}
        open={!!selectedLesson}
        onOpenChange={(open) => !open && setSelectedLesson(null)}
      />
    </div>
  );
}
