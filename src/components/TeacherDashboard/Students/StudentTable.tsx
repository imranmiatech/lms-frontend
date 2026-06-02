import { useState } from "react";
import { Search, ChevronDown, Eye, MessageSquare, Trash2 } from "lucide-react";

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

const STUDENTS: Student[] = [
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

function StudentRow({
  student,
  isLast,
}: {
  student: Student;
  isLast: boolean;
}) {
  return (
    <tr
      className={`hover:bg-gray-50 transition-colors ${!isLast ? "border-b border-gray-100" : ""}`}
    >
      <td className="px-3 md:px-5 py-3 md:py-4">
        <div className="flex items-center gap-2 md:gap-3">
          <img
            src={student.avatar}
            alt={student.name}
            className="w-8 h-8 md:w-9 md:h-9 rounded-full object-cover shrink-0"
          />
          <div>
            <div className="text-[12px] md:text-[14px] font-semibold text-gray-900 whitespace-nowrap">
              {student.name}
            </div>
            <div className="text-[10px] md:text-[12px] text-gray-500 whitespace-nowrap">
              {student.email}
            </div>
          </div>
        </div>
      </td>
      <td className="px-3 md:px-5 py-3 md:py-4 text-[12px] md:text-[14px] text-gray-700">
        {student.courses}
      </td>
      <td className="px-3 md:px-5 py-3 md:py-4 text-[12px] md:text-[14px] text-gray-700 whitespace-nowrap">
        {student.lesson}
      </td>
      <td className="px-3 md:px-5 py-3 md:py-4 text-[12px] md:text-[14px] text-gray-700 whitespace-nowrap">
        {student.joined}
      </td>
      <td className="px-3 md:px-5 py-3 md:py-4">
        <div className="flex flex-col gap-1">
          {student.activeCourses.map((ac) => (
            <CourseBadge key={ac} type={ac} />
          ))}
        </div>
      </td>
      <td className="px-3 md:px-5 py-3 md:py-4">
        <div className="flex items-center gap-1 md:gap-2">
          <button className="text-gray-500 hover:text-gray-700 p-1 transition-colors cursor-pointer">
            <Eye size={17} />
          </button>
          <button className="text-gray-500 hover:text-gray-700 p-1 transition-colors cursor-pointer">
            <MessageSquare size={17} />
          </button>
          <button className="text-red-400 hover:text-red-600 p-1 transition-colors cursor-pointer">
            <Trash2 size={17} />
          </button>
        </div>
      </td>
    </tr>
  );
}

function Pagination({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-1 md:gap-1.5">
      <button className="px-2 md:px-3 py-1 md:py-1.5 rounded-lg border border-gray-200 text-[11px] md:text-[13px] text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">
        Previous
      </button>
      {Array.from({ length: total }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          className={`w-7 h-7 md:w-8 md:h-8 rounded-lg text-[11px] md:text-[13px] font-medium transition-colors cursor-pointer ${p === current ? "bg-[#1A3C34] text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
        >
          {p}
        </button>
      ))}
      <button className="px-2 md:px-3 py-1 md:py-1.5 rounded-lg border border-gray-200 text-[11px] md:text-[13px] text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">
        Next
      </button>
    </div>
  );
}

export default function StudentTable() {
  const [search, setSearch] = useState("");

  const filtered = STUDENTS.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="bg-[#F9FAFB] min-h-full">
      {/* Header */}
      <div className="mb-4 md:mb-6">
        <h1 className="text-[20px] md:text-[28px] font-medium text-gray-900">
          Students
        </h1>
        <p className="text-[12px] md:text-[14px] text-gray-500 mt-1">
          Manage and track your student roster
        </p>
      </div>

      {/* Search & Filter Section - Responsive Layout */}
      <div className="flex flex-col sm:flex-row items-start sm:items-stretch gap-3 mb-4 md:mb-6">
        {/* Box 1: Search Box */}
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

        {/* Box 2: Filter Button - Moves below on mobile, smaller size */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-2 md:p-2.5 flex items-center w-fit">
          <div className="flex items-center gap-1.5 md:gap-2 border border-gray-200 rounded-xl px-3 py-1.5 md:px-4 md:py-2 cursor-pointer text-[12px] md:text-[14px] text-gray-700 whitespace-nowrap bg-white hover:bg-gray-50 transition-colors group">
            All courses
            <ChevronDown
              size={14}
              className="text-gray-500 group-hover:translate-y-0.5 transition-transform"
            />
          </div>
        </div>
      </div>

      {/* Table Section */}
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
            <tbody>
              {filtered.map((s, i) => (
                <StudentRow
                  key={s.id}
                  student={s}
                  isLast={i === filtered.length - 1}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-1">
        <span className="text-[11px] md:text-[13px] text-gray-500">
          Showing{" "}
          <span className="font-semibold text-gray-900">{filtered.length}</span>{" "}
          of{" "}
          <span className="font-semibold text-gray-900">{STUDENTS.length}</span>{" "}
          users
        </span>
        <Pagination current={1} total={3} />
      </div>
    </div>
  );
}
