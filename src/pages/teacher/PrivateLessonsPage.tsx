import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, ChevronDown } from "lucide-react";
import PrivateLessonsTable from "../../components/TeacherDashboard/privateLesson/PrivateLessonsTable";

// Lesson Interface (অপরিবর্তিত)
export interface Lesson {
  id: number;
  userName: string;
  email: string;
  lessonName: string;
  lessonType: string;
  date: string;
  time: string;
  duration: string;
  status: "Live" | "Upcoming" | "Completed" | "Cancelled";
  isLive?: boolean;
}

// Dummy Data (অপরিবর্তিত)
const ALL_LESSONS: Lesson[] = [
  {
    id: 1,
    userName: "Albert Flores",
    email: "georgia.young@example.com",
    lessonName: "Jango Courses",
    lessonType: "Private",
    date: "May 20, 2026",
    time: "10:41 pm",
    duration: "30 min",
    status: "Live",
    isLive: true,
  },
  {
    id: 2,
    userName: "Jacob Jones",
    email: "nathan.roberts@example.com",
    lessonName: "Html",
    lessonType: "Private",
    date: "Jun 1, 2026",
    time: "05:49 pm",
    duration: "45 min",
    status: "Upcoming",
  },
  {
    id: 3,
    userName: "Floyd Miles",
    email: "debra.holt@example.com",
    lessonName: "Angular Courses",
    lessonType: "Private",
    date: "Jan 19, 2026",
    time: "11:23 pm",
    duration: "1 hr",
    status: "Upcoming",
  },
  {
    id: 4,
    userName: "Robert Fox",
    email: "sara.cruz@example.com",
    lessonName: "LaravelCourses",
    lessonType: "Private",
    date: "Jan 19, 2026",
    time: "06:41 pm",
    duration: "15 min",
    status: "Upcoming",
  },
  {
    id: 5,
    userName: "Darlene Robertson",
    email: "michelle.rivera@example.com",
    lessonName: "NodeJS Courses",
    lessonType: "Private",
    date: "Jan 24, 2026",
    time: "07:40 am",
    duration: "30 min",
    status: "Completed",
  },
  {
    id: 6,
    userName: "Leslie Alexander",
    email: "alma.lawson@example.com",
    lessonName: "Objective C Courses",
    lessonType: "Private",
    date: "Jan 24, 2026",
    time: "11:49 pm",
    duration: "30 min",
    status: "Cancelled",
  },
  {
    id: 7,
    userName: "Savannah Nguyen",
    email: "michael.mitc@example.com",
    lessonName: "CSS3 Courses",
    lessonType: "Private",
    date: "Jan 19, 2026",
    time: "05:51 am",
    duration: "1 hr",
    status: "Completed",
  },
  {
    id: 8,
    userName: "Courtney Henry",
    email: "courtney.henry@example.com",
    lessonName: "React Fundamentals",
    lessonType: "Private",
    date: "Feb 5, 2026",
    time: "02:00 pm",
    duration: "1 hr",
    status: "Upcoming",
  },
  {
    id: 9,
    userName: "Jerome Bell",
    email: "jerome.bell@example.com",
    lessonName: "Python Basics",
    lessonType: "Private",
    date: "Feb 10, 2026",
    time: "09:00 am",
    duration: "45 min",
    status: "Completed",
  },
  {
    id: 10,
    userName: "Kristin Watson",
    email: "kristin.watson@example.com",
    lessonName: "Vue.js Advanced",
    lessonType: "Private",
    date: "Feb 12, 2026",
    time: "03:30 pm",
    duration: "1 hr",
    status: "Cancelled",
  },
];

const ROWS_PER_PAGE = 7;
const STATUS_OPTIONS = [
  "All Status",
  "Live",
  "Upcoming",
  "Completed",
  "Cancelled",
] as const;
type StatusFilter = (typeof STATUS_OPTIONS)[number];

export default function PrivateLessonsPage() {
  const navigate = useNavigate();

  // States
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All Status");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [statusDropdownOpen, setStatusDropdownOpen] = useState<boolean>(false);

  // Logic: Filtering & Pagination
  const filtered = ALL_LESSONS.filter((lesson) => {
    const matchesSearch =
      lesson.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.lessonName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "All Status" || lesson.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / ROWS_PER_PAGE);
  const startIndex = (currentPage - 1) * ROWS_PER_PAGE;
  const paginatedLessons = filtered.slice(
    startIndex,
    startIndex + ROWS_PER_PAGE,
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleStatusChange = (status: StatusFilter) => {
    setStatusFilter(status);
    setStatusDropdownOpen(false);
    setCurrentPage(1);
  };

  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) pages.push(i);
    return pages;
  };

  return (
    <div className="flex-1 bg-[#F5F9FA] min-h-screen">
      <main>
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 md:mb-8 gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-[28px] font-medium text-gray-900 leading-tight">
              Private Lessons
            </h1>
            <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-500 mt-1">
              Manage all your 1-on-1 sessions
            </p>
          </div>
          <button
            onClick={() =>
              navigate("/teacher/create-course/basic-info?from=private-lessons")
            }
            className="flex items-center cursor-pointer justify-center gap-1.5 sm:gap-2 bg-[#1A3C34] hover:bg-[#14302a] text-white text-[11px] sm:text-[13px] md:text-[14px] font-semibold px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3.5 rounded-xl transition-all w-fit self-start md:self-auto active:scale-95 shadow-sm"
          >
            Create Course
            <Plus
              size={14}
              className="sm:w-[16px] md:w-[18px]"
              strokeWidth={2.5}
            />
          </button>
        </div>

        {/* Search & Filter Section - Separated into Two Boxes */}
        <div className="flex flex-col sm:flex-row items-start sm:items-stretch gap-3 sm:gap-4 mb-6">
          {/* Box 1: Search Box */}
          <div className="w-full sm:flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-2 sm:p-2.5 flex items-center">
            <div className="flex-1 flex items-center gap-2 sm:gap-3 bg-[#F9FAFB] px-3 py-2 rounded-xl border border-transparent focus-within:border-gray-200 transition-all">
              <Search size={16} className="text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Search lessons..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="flex-1 text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 placeholder-gray-400 outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Box 2: Status Dropdown Box */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-2 sm:p-2.5 flex items-center w-fit">
            <div className="relative">
              <button
                onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                className="flex cursor-pointer items-center gap-1.5 sm:gap-2 border border-gray-100 rounded-xl px-3 py-2 sm:px-4 sm:py-2.5 text-[11px] sm:text-[13px] md:text-[14px] text-gray-600 font-medium hover:bg-gray-50 transition-all min-w-[110px] sm:min-w-[140px] justify-between"
              >
                <span className="truncate">{statusFilter}</span>
                <ChevronDown
                  size={14}
                  className={`text-gray-400 transition-transform ${statusDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              {statusDropdownOpen && (
                <div className="absolute left-0 sm:right-0 top-full mt-2 bg-white border border-gray-100 rounded-xl shadow-xl z-30 min-w-[140px] py-1.5 overflow-hidden">
                  {STATUS_OPTIONS.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleStatusChange(option)}
                      className={`w-full text-left px-4 py-2 text-[12px] sm:text-[13px] transition-colors ${statusFilter === option ? "bg-gray-50 text-[#1A3C34] font-bold" : "text-gray-600 hover:bg-gray-50"}`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Table Wrapper & Pagination (অপরিবর্তিত) */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <PrivateLessonsTable lessons={paginatedLessons} />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
          <p className="text-[11px] sm:text-[13px] text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-900">
              {filtered.length === 0 ? 0 : startIndex + 1}
            </span>{" "}
            to{" "}
            <span className="font-semibold text-gray-900">
              {Math.min(startIndex + ROWS_PER_PAGE, filtered.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-900">
              {filtered.length}
            </span>{" "}
            results
          </p>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 cursor-pointer rounded-lg border border-gray-200 text-[11px] sm:text-[13px] font-medium text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            >
              Prev
            </button>
            {getPageNumbers().map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg text-[11px] sm:text-[13px] font-medium transition-all ${currentPage === page ? "bg-[#1A3C34] text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages || totalPages === 0}
              className="px-3 py-1.5 cursor-pointer rounded-lg border border-gray-200 text-[11px] sm:text-[13px] font-medium text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
