import React, { useState } from "react";
import {
  Search,
  ChevronDown,
  Eye,
  MessageSquare,
  Trash2,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { motion, AnimatePresence, Variants } from "framer-motion";

export interface Student {
  id: number;
  name: string;
  email: string;
  avatar: string;
  courses: number;
  lesson: string;
  joined: string;
  activeCourses: ("Group" | "Private")[];
}

const INITIAL_STUDENTS: Student[] = [
  {
    id: 1,
    name: "Albert Flores",
    email: "georgia.young@example.com",
    avatar: "https://i.pravatar.cc/40?img=11",
    courses: 2,
    lesson: "24 completed",
    joined: "May 20, 2026",
    activeCourses: ["Group", "Private"],
  },
  {
    id: 2,
    name: "Jacob Jones",
    email: "nathan.roberts@example.com",
    avatar: "https://i.pravatar.cc/40?img=12",
    courses: 2,
    lesson: "8 completed",
    joined: "Jun 1, 2026",
    activeCourses: ["Group"],
  },
  {
    id: 3,
    name: "Floyd Miles",
    email: "debra.holt@example.com",
    avatar: "https://i.pravatar.cc/40?img=5",
    courses: 1,
    lesson: "12 completed",
    joined: "Jan 19, 2026",
    activeCourses: ["Private"],
  },
  {
    id: 4,
    name: "Robert Fox",
    email: "sara.cruz@example.com",
    avatar: "https://i.pravatar.cc/40?img=15",
    courses: 3,
    lesson: "6 completed",
    joined: "Jan 19, 2026",
    activeCourses: ["Group"],
  },
  {
    id: 5,
    name: "Darlene Robertson",
    email: "michelle.rivera@example.com",
    avatar: "https://i.pravatar.cc/40?img=9",
    courses: 2,
    lesson: "7 completed",
    joined: "Jan 24, 2026",
    activeCourses: ["Private"],
  },
  {
    id: 6,
    name: "Leslie Alexander",
    email: "alma.lawson@example.com",
    avatar: "https://i.pravatar.cc/40?img=47",
    courses: 1,
    lesson: "2 completed",
    joined: "Jan 24, 2026",
    activeCourses: ["Private"],
  },
  {
    id: 7,
    name: "Savannah Nguyen",
    email: "michael.mitc@example.com",
    avatar: "https://i.pravatar.cc/40?img=23",
    courses: 1,
    lesson: "12 completed",
    joined: "Jan 19, 2026",
    activeCourses: ["Group"],
  },
];

const BADGE_STYLE: Record<string, string> = {
  Group: "bg-blue-50 text-blue-600",
  Private: "bg-orange-50 text-orange-500",
};

// --- Sub-components ---
function CourseBadge({ type }: { type: "Group" | "Private" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] md:text-[12px] font-medium px-1.5 md:px-2 py-0.5 rounded-full w-fit ${BADGE_STYLE[type]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {type}
    </span>
  );
}

// --- Main Student Table Component ---
export default function StudentTable() {
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [search, setSearch] = useState("");

  // Modal States
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDeleteClick = (student: Student) => {
    setStudentToDelete(student);
  };

  const confirmDelete = () => {
    if (studentToDelete) {
      setStudents(students.filter((s) => s.id !== studentToDelete.id));
      setStudentToDelete(null);
      setShowSuccess(true);
    }
  };

  const modalVariants: Variants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.3 } },
    exit: { scale: 0.9, opacity: 0, transition: { duration: 0.2 } },
  };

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
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 text-[12px] md:text-[14px] text-gray-700 outline-none placeholder-gray-400 bg-transparent"
            />
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-2 md:p-2.5 flex items-center w-fit">
          <div className="flex items-center gap-1.5 md:gap-2 border border-gray-200 rounded-xl px-3 py-1.5 md:px-4 md:py-2 cursor-pointer text-[12px] md:text-[14px] text-gray-700 whitespace-nowrap bg-white hover:bg-gray-50 transition-colors group">
            All courses{" "}
            <ChevronDown
              size={14}
              className="text-gray-500 group-hover:translate-y-0.5 transition-transform"
            />
          </div>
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
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-3 md:px-5 py-3 md:py-4">
                    <div className="flex items-center gap-2 md:gap-3">
                      <img
                        src={s.avatar}
                        alt={s.name}
                        className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-[12px] md:text-[14px] font-semibold text-gray-900 truncate">
                          {s.name}
                        </div>
                        <div className="text-[10px] md:text-[12px] text-gray-500 truncate">
                          {s.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 md:px-5 py-3 md:py-4 text-[12px] md:text-[14px] text-gray-700">
                    {s.courses}
                  </td>
                  <td className="px-3 md:px-5 py-3 md:py-4 text-[12px] md:text-[14px] text-gray-700">
                    {s.lesson}
                  </td>
                  <td className="px-3 md:px-5 py-3 md:py-4 text-[12px] md:text-[14px] text-gray-700">
                    {s.joined}
                  </td>
                  <td className="px-3 md:px-5 py-3 md:py-4">
                    <div className="flex flex-col gap-1">
                      {s.activeCourses.map((ac) => (
                        <CourseBadge key={ac} type={ac} />
                      ))}
                    </div>
                  </td>
                  <td className="px-3 md:px-5 py-3 md:py-4">
                    <div className="flex items-center gap-1 md:gap-2">
                      <button className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer">
                        <Eye size={17} />
                      </button>
                      <button className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer">
                        <MessageSquare size={17} />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(s)}
                        className="text-red-400 hover:text-red-600 p-1 !cursor-pointer transition-colors"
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

      {/* --- Confirmation Modal --- */}
      <AnimatePresence>
        {studentToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setStudentToDelete(null)}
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
                  "{studentToDelete.name}"
                </span>
                ? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setStudentToDelete(null)}
                  className="flex-1 py-2.5 bg-gray-50 text-gray-700 rounded-xl font-bold !cursor-pointer hover:bg-gray-100 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 py-2.5 bg-red-500 text-white rounded-xl font-bold !cursor-pointer hover:bg-red-600 transition-all shadow-lg shadow-red-200"
                >
                  Yes, Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- Success Modal --- */}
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
                className="w-full py-3 bg-[#1A3C34] text-white rounded-xl font-bold !cursor-pointer hover:bg-[#14302a] transition-all active:scale-95 shadow-xl shadow-emerald-900/10"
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
