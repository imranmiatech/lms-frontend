import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, ChevronDown } from "lucide-react";
import PrivateLessonsTable from "../../components/TeacherDashboard/privateLesson/PrivateLessonsTable";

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
  {
    id: 11,
    userName: "Cameron Williamson",
    email: "cameron.w@example.com",
    lessonName: "TypeScript Deep Dive",
    lessonType: "Private",
    date: "Feb 15, 2026",
    time: "11:00 am",
    duration: "30 min",
    status: "Upcoming",
  },
  {
    id: 12,
    userName: "Bessie Cooper",
    email: "bessie.cooper@example.com",
    lessonName: "Docker & Kubernetes",
    lessonType: "Private",
    date: "Feb 18, 2026",
    time: "04:00 pm",
    duration: "1 hr",
    status: "Completed",
  },
  {
    id: 13,
    userName: "Arlene McCoy",
    email: "arlene.mccoy@example.com",
    lessonName: "GraphQL Mastery",
    lessonType: "Private",
    date: "Mar 1, 2026",
    time: "10:00 am",
    duration: "45 min",
    status: "Upcoming",
  },
  {
    id: 14,
    userName: "Dianne Russell",
    email: "dianne.russell@example.com",
    lessonName: "AWS Fundamentals",
    lessonType: "Private",
    date: "Mar 3, 2026",
    time: "01:00 pm",
    duration: "1 hr",
    status: "Completed",
  },
  {
    id: 15,
    userName: "Guy Hawkins",
    email: "guy.hawkins@example.com",
    lessonName: "MongoDB Essentials",
    lessonType: "Private",
    date: "Mar 5, 2026",
    time: "08:30 am",
    duration: "30 min",
    status: "Upcoming",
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
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All Status");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [statusDropdownOpen, setStatusDropdownOpen] = useState<boolean>(false);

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

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getPageNumbers = (): number[] => {
    const pages: number[] = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="flex-1 bg-[#F5F9FA] min-h-screen">
      {/* Top Header */}

      {/* Page Content */}
      <main className="px-8 py-7">
        {/* Page Title + Create Button */}
        <div className="flex items-start justify-between mb-7">
          <div>
            <h1 className="text-[28px] font-bold text-gray-900 leading-tight">
              Private Lessons
            </h1>
            <p className="text-[14px] text-gray-500 mt-1">
              Manage all your 1-on-1 sessions
            </p>
          </div>
          <button
            onClick={() => navigate("/teacher/create-course/basic-info")}
            className="flex items-center gap-2 bg-[#1A3C34] hover:bg-[#14302a] text-white text-[14px] font-semibold px-5 py-3 rounded-xl cursor-pointer transition-colors"
          >
            Create Course
            <Plus size={18} strokeWidth={2.5} />
          </button>
        </div>

        {/* Search + Filter */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4 flex items-center gap-4 mb-5">
          <div className="flex-1 flex items-center gap-3">
            <Search size={18} className="text-gray-400 shrink-0" />
            <input
              type="text"
              placeholder="Search by name or subject..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="flex-1 text-[14px] text-gray-700 placeholder-gray-400 outline-none bg-transparent"
            />
          </div>
          {/* Status Dropdown */}
          <div className="relative">
            <button
              onClick={() => setStatusDropdownOpen((prev) => !prev)}
              className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-600 font-medium cursor-pointer hover:bg-gray-50 transition-colors min-w-[130px] justify-between"
            >
              {statusFilter}
              <ChevronDown size={16} className="text-gray-400" />
            </button>
            {statusDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 bg-white border border-gray-100 rounded-xl shadow-lg z-20 min-w-[140px] py-1 overflow-hidden">
                {STATUS_OPTIONS.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleStatusChange(option)}
                    className={`w-full text-left px-4 py-2.5 text-[13px] cursor-pointer transition-colors ${
                      statusFilter === option
                        ? "bg-[#F5F9FA] text-gray-900 font-semibold"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <PrivateLessonsTable lessons={paginatedLessons} />

        {/* Pagination */}
        <div className="flex items-center justify-between mt-5 px-1">
          <p className="text-[13px] text-gray-500">
            Showing {filtered.length === 0 ? 0 : startIndex + 1} to{" "}
            {Math.min(startIndex + ROWS_PER_PAGE, filtered.length)} of{" "}
            {filtered.length} users
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-xl text-[13px] font-medium border transition-colors cursor-pointer ${
                currentPage === 1
                  ? "border-gray-200 text-gray-300 cursor-not-allowed"
                  : "border-gray-200 text-gray-600 hover:bg-gray-100"
              }`}
            >
              Previous
            </button>
            {getPageNumbers().map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`w-9 h-9 rounded-xl text-[13px] font-medium border transition-colors cursor-pointer ${
                  currentPage === page
                    ? "bg-[#1A3C34] text-white border-[#1A3C34]"
                    : "border-gray-200 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages || totalPages === 0}
              className={`px-4 py-2 rounded-xl text-[13px] font-medium border transition-colors cursor-pointer ${
                currentPage === totalPages || totalPages === 0
                  ? "border-gray-200 text-gray-300 cursor-not-allowed"
                  : "border-gray-200 text-gray-600 hover:bg-gray-100"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
