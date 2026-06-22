// pages/StudentTable.tsx

import { useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  Search,
  ChevronDown,
  Eye,
  MessageSquare,
  Trash2,
  AlertCircle,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  useGetTutorStudentsQuery,
  useDeleteStudentMutation,
} from "../../../redux/features/TeacherDashApi/Students/studentApi";
import { useCreateConversationMutation } from "../../../redux/features/chat/chatApi";
import { setActiveConversationId } from "../../../redux/features/chat/chatSlice";
import type {
  StudentListItem,
  GetStudentsParams,
} from "../../../redux/features/TeacherDashApi/Students/studentTypes";
import StudentDetailDrawer from "./StudentDetailDrawer"; // ← new import

// ─── Helpers ──────────────────────────────────────────────────────────────────

const BADGE_STYLE: Record<string, string> = {
  group: "bg-blue-50 text-blue-600",
  private: "bg-orange-50 text-orange-500",
};

function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function CourseBadge({ type }: { type: string }) {
  const label = type.charAt(0).toUpperCase() + type.slice(1);
  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] md:text-[12px] font-medium px-1.5 md:px-2 py-0.5 rounded-full w-fit ${
        BADGE_STYLE[type] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}

function StudentAvatar({
  name,
  imageUrl,
}: {
  name: string;
  imageUrl: string | null;
}) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={name}
        className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover shrink-0"
      />
    );
  }
  return (
    <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
      <span className="text-[10px] md:text-[11px] font-bold text-gray-500">
        {getInitials(name)}
      </span>
    </div>
  );
}

// ─── Animation variants ───────────────────────────────────────────────────────

const modalVariants: Variants = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.3 } },
  exit: { scale: 0.9, opacity: 0, transition: { duration: 0.2 } },
};

// ─── Filter options ───────────────────────────────────────────────────────────

const FILTER_OPTIONS: {
  label: string;
  value: NonNullable<GetStudentsParams["type"]>;
}[] = [
  { label: "All courses", value: "all" },
  { label: "Group", value: "group" },
  { label: "Private", value: "private" },
];

// ─── Loading skeleton row ─────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      <td className="px-3 md:px-5 py-3 md:py-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gray-200 shrink-0" />
          <div className="space-y-1.5">
            <div className="h-3 w-28 bg-gray-200 rounded" />
            <div className="h-2.5 w-36 bg-gray-100 rounded" />
          </div>
        </div>
      </td>
      {[0, 1, 2, 3].map((i) => (
        <td key={i} className="px-3 md:px-5 py-3 md:py-4">
          <div className="h-3 w-16 bg-gray-200 rounded" />
        </td>
      ))}
      <td className="px-3 md:px-5 py-3 md:py-4">
        <div className="h-3 w-20 bg-gray-100 rounded" />
      </td>
    </tr>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function StudentTable() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Query params state
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [type, setType] =
    useState<NonNullable<GetStudentsParams["type"]>>("all");
  const [page, setPage] = useState<number>(1);
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);

  // Modal / drawer state
  const [studentToDelete, setStudentToDelete] =
    useState<StudentListItem | null>(null);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);
  const [selectedStudent, setSelectedStudent] = // ← NEW
    useState<StudentListItem | null>(null);

  // Debounce timer ref
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setDebouncedSearch(value);
      setPage(1);
    }, 400);
  }, []);

  // RTK Query
  const { data, isLoading, isFetching, isError } = useGetTutorStudentsQuery({
    page,
    limit: 10,
    type,
    search: debouncedSearch.trim() || undefined,
  });

  const [deleteStudent, { isLoading: isDeleting }] = useDeleteStudentMutation();
  const [createConversation, { isLoading: isCreatingChat }] =
    useCreateConversationMutation();

  const students: StudentListItem[] = data?.data ?? [];
  const meta = data?.meta;

  // ── Handlers ──

  const handleChatClick = async (studentId: string) => {
    try {
      const conversation = await createConversation(studentId).unwrap();
      dispatch(setActiveConversationId(conversation.id));
      navigate("/teacher/message");
    } catch (err) {
      console.error("Failed to open chat:", err);
    }
  };

  const handleDeleteClick = (student: StudentListItem) => {
    setStudentToDelete(student);
  };

  const confirmDelete = async () => {
    if (!studentToDelete) return;
    try {
      await deleteStudent(studentToDelete.studentId).unwrap();
      setStudentToDelete(null);
      setShowSuccess(true);
    } catch (err) {
      console.error("Delete failed:", err);
      setStudentToDelete(null);
    }
  };

  const handleTypeSelect = (value: NonNullable<GetStudentsParams["type"]>) => {
    setType(value);
    setPage(1);
    setShowFilterDropdown(false);
  };

  // ─── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="bg-[#F9FAFB] min-h-full relative">
      {/* Header */}
      <div className="mb-4 md:mb-6">
        <h1 className="text-[20px] md:text-[28px] font-medium text-gray-900">
          Students
        </h1>
        <p className="text-[12px] md:text-[14px] text-gray-500 mt-1">
          Manage and track your student roster
        </p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row items-start sm:items-stretch gap-3 mb-4 md:mb-6">
        <div className="w-full sm:flex-1 bg-white rounded-2xl border border-gray-200 shadow-sm p-2 md:p-2.5 flex items-center">
          <div className="flex-1 flex items-center gap-2 md:gap-3 bg-[#F9FAFB] px-3 py-2 rounded-xl border border-transparent focus-within:border-gray-200 transition-all">
            <Search size={16} className="text-gray-400 shrink-0" />
            <input
              type="text"
              placeholder="Search by student name"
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

        <div className="relative bg-white rounded-2xl border border-gray-200 shadow-sm p-2 md:p-2.5 flex items-center w-fit">
          <button
            onClick={() => setShowFilterDropdown((prev) => !prev)}
            className="flex items-center gap-1.5 md:gap-2 border border-gray-200 rounded-xl px-3 py-1.5 md:px-4 md:py-2 cursor-pointer text-[12px] md:text-[14px] text-gray-700 whitespace-nowrap bg-white hover:bg-gray-50 transition-colors"
          >
            {FILTER_OPTIONS.find((o) => o.value === type)?.label ??
              "All courses"}
            <ChevronDown
              size={14}
              className={`text-gray-500 transition-transform duration-200 ${
                showFilterDropdown ? "rotate-180" : ""
              }`}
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
                {FILTER_OPTIONS.map((opt) => (
                  <li key={opt.value}>
                    <button
                      onClick={() => handleTypeSelect(opt.value)}
                      className={`w-full text-left px-4 py-2 text-[13px] hover:bg-gray-50 transition-colors ${
                        type === opt.value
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

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-4 md:mb-5 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {[
                  "Student Name",
                  "Courses",
                  "Lesson",
                  "Joined",
                  "Active Courses",
                  "Action",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left text-[11px] md:text-[13px] font-semibold text-gray-900 px-3 md:px-5 py-3 md:py-4 whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {isLoading &&
                Array.from({ length: 5 }).map((_, i) => (
                  <SkeletonRow key={i} />
                ))}

              {isError && !isLoading && (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-14 text-[13px] text-red-400"
                  >
                    Failed to load students. Please try again.
                  </td>
                </tr>
              )}

              {!isLoading && !isError && students.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-14 text-[13px] text-gray-400"
                  >
                    No students found.
                  </td>
                </tr>
              )}

              {!isLoading &&
                !isError &&
                students.map((s: StudentListItem) => (
                  <tr
                    key={s.studentId}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {/* Name & email */}
                    <td className="px-3 md:px-5 py-3 md:py-4">
                      <div className="flex items-center gap-2 md:gap-3">
                        <StudentAvatar
                          name={s.studentName}
                          imageUrl={s.studentImage}
                        />
                        <div className="min-w-0">
                          <div className="text-[12px] md:text-[14px] font-semibold text-gray-900 truncate">
                            {s.studentName}
                          </div>
                          <div className="text-[10px] md:text-[12px] text-gray-500 truncate">
                            {s.studentEmail}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-3 md:px-5 py-3 md:py-4 text-[12px] md:text-[14px] text-gray-700">
                      {s.courses}
                    </td>

                    <td className="px-3 md:px-5 py-3 md:py-4 text-[12px] md:text-[14px] text-gray-700">
                      {s.lessonCompleted} completed
                    </td>

                    <td className="px-3 md:px-5 py-3 md:py-4 text-[12px] md:text-[14px] text-gray-700">
                      {formatDate(s.joined)}
                    </td>

                    <td className="px-3 md:px-5 py-3 md:py-4">
                      <div className="flex flex-col gap-1">
                        {s.activeCourses.map((ac: string) => (
                          <CourseBadge key={ac} type={ac} />
                        ))}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-3 md:px-5 py-3 md:py-4">
                      <div className="flex items-center gap-1 md:gap-2">
                        {/* ── Eye button → open drawer ── */}
                        <button
                          onClick={() => setSelectedStudent(s)}
                          className="text-gray-400 hover:text-[#0E3128] p-1 cursor-pointer transition-colors"
                          title="View student details"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() => handleChatClick(s.studentId)}
                          disabled={isCreatingChat}
                          className="text-gray-400 hover:text-blue-600 p-1 cursor-pointer transition-colors disabled:opacity-50"
                          title="Chat with student"
                        >
                          {isCreatingChat ? (
                            <Loader2 size={17} className="animate-spin" />
                          ) : (
                            <MessageSquare size={17} />
                          )}
                        </button>

                        <button
                          onClick={() => handleDeleteClick(s)}
                          className="text-red-400 hover:text-red-600 p-1 cursor-pointer transition-colors"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-between px-1 pb-2">
          <p className="text-[12px] text-gray-500">
            Showing {meta.from}–{meta.to} of {meta.total} students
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

      {/* ── Student Detail Drawer ── */}
      <StudentDetailDrawer
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
        onChat={handleChatClick}
        isCreatingChat={isCreatingChat}
      />

      {/* ── Delete confirmation modal ── */}
      <AnimatePresence>
        {studentToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => {
                if (!isDeleting) setStudentToDelete(null);
              }}
            />
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative bg-white rounded-3xl shadow-2xl p-6 w-full max-w-[380px] text-center overflow-hidden"
            >
              <div className="mx-auto w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
                <AlertCircle size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Want to delete?
              </h3>
              <p className="text-gray-500 text-[14px] mb-6 px-4">
                Are you sure you want to remove{" "}
                <span className="font-bold text-gray-900">
                  &ldquo;{studentToDelete.studentName}&rdquo;
                </span>
                ? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  disabled={isDeleting}
                  onClick={() => setStudentToDelete(null)}
                  className="flex-1 py-2.5 bg-gray-50 text-gray-700 rounded-xl font-bold cursor-pointer hover:bg-gray-100 transition-all disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  disabled={isDeleting}
                  onClick={confirmDelete}
                  className="flex-1 py-2.5 bg-red-500 text-white rounded-xl font-bold cursor-pointer hover:bg-red-600 transition-all shadow-lg shadow-red-200 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isDeleting ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      Deleting…
                    </>
                  ) : (
                    "Yes, Delete"
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Success modal ── */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative bg-white rounded-3xl shadow-2xl p-8 w-full max-w-[360px] text-center"
            >
              <div className="mx-auto w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                >
                  <CheckCircle size={36} />
                </motion.div>
              </div>
              <h3 className="text-[22px] font-bold text-gray-900 mb-1">
                Success!
              </h3>
              <p className="text-gray-500 text-[14px] mb-6">
                Student has been deleted successfully from your roster.
              </p>
              <button
                onClick={() => setShowSuccess(false)}
                className="w-full py-3 bg-[#0E3128] text-white rounded-xl font-bold cursor-pointer hover:bg-[#14302a] transition-all active:scale-95 shadow-xl shadow-emerald-900/10"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
