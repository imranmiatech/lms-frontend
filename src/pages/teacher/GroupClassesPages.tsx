import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  ChevronDown,
  X,
  BookOpen,
  DollarSign,
  AlignLeft,
} from "lucide-react";
import CourseCard, {
  type Course,
} from "../../components/TeacherDashboard/groupClasses/CourseCard";

type CourseStatus = "Active" | "Completed" | "Draft" | "Pending" | "Archived";

interface GroupCourse extends Omit<Course, "status"> {
  status: CourseStatus;
}

const COURSES: GroupCourse[] = [
  {
    id: 1,
    title: "Web Development Bootcamp",
    enrolled: 8,
    total: 15,
    nextClass: "May 24, 2:20 pm",
    price: 206,
    completion: 65,
    status: "Active",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=220&fit=crop",
    description:
      "A comprehensive bootcamp covering foundations to advanced React and Node.js backends.",
    totalEarning: 2630,
    nextLesson: "3 pm",
  },
  {
    id: 2,
    title: "Full-Stack Web Development",
    enrolled: 8,
    total: 15,
    nextClass: "May 24, 2:20 pm",
    price: 206,
    completion: 40,
    status: "Active",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=220&fit=crop",
    description:
      "A comprehensive bootcamp covering foundations to advanced React and Node.js backends.",
    totalEarning: 2630,
    nextLesson: "3 pm",
  },
  {
    id: 3,
    title: "Advanced Python Programming",
    enrolled: 8,
    total: 15,
    nextClass: "Completed",
    price: 206,
    completion: 100,
    status: "Completed",
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400&h=220&fit=crop",
    description: "Master modern Python features and best practices.",
    totalEarning: 2630,
    nextLesson: "3 pm",
  },
];

export default function GroupClassesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<CourseStatus | "All Status">(
    "All Status",
  );
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Modal ওপেন থাকলে স্ক্রল বন্ধ করার জন্য
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isModalOpen]);

  const filtered = COURSES.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "All Status" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusSelect = (status: CourseStatus | "All Status") => {
    setStatusFilter(status);
    setIsDropdownOpen(false);
  };

  return (
    <div className=" bg-[#F9FAFB] min-h-full max-w-[1600px] mx-auto">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-[28px] font-medium text-gray-900 leading-tight">
            Group Classes
          </h1>
          <p className="text-[12px] sm:text-[14px] text-gray-500 mt-1">
            Manage your courses and sessions
          </p>
        </div>

        {/* Create New Button - Fixed for SM devices */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center cursor-pointer justify-center gap-2 bg-[#1A3C34] text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-[12px] sm:text-[14px] font-semibold hover:bg-[#14302a] transition-all active:scale-95 whitespace-nowrap w-fit self-start sm:self-auto shadow-sm"
        >
          Create New <Plus size={16} />
        </button>
      </div>

      {/* Search & Filter Section - Separated into Two Boxes */}
      <div className="flex flex-col sm:flex-row items-start sm:items-stretch gap-3 mb-8">
        {/* Box 1: Search Box */}
        <div className="w-full sm:flex-1 bg-white border border-gray-200 rounded-xl px-4 py-2 sm:p-2.5 shadow-sm flex items-center">
          <div className="flex-1 flex items-center gap-3 bg-[#F9FAFB] px-3 py-2 rounded-xl border border-transparent focus-within:border-gray-200 transition-all">
            <Search size={18} className="text-gray-400 shrink-0" />
            <input
              type="text"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 text-[13px] sm:text-[14px] outline-none bg-transparent text-gray-700 w-full"
            />
          </div>
        </div>

        {/* Box 2: Status Dropdown Box */}
        <div className="bg-white border border-gray-200 rounded-xl px-4 py-2 sm:p-2.5 shadow-sm flex items-center w-fit">
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2 sm:py-2.5 text-[12px] sm:text-[14px] text-gray-700 min-w-[120px] sm:min-w-[140px] justify-between hover:bg-gray-50 transition-colors cursor-pointer"
            >
              {statusFilter}
              <ChevronDown
                size={16}
                className={`text-gray-400 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setIsDropdownOpen(false)}
                />
                <div className="absolute top-full left-0 sm:right-0 mt-2 w-full lg:w-[180px] bg-white border border-gray-200 rounded-xl shadow-xl z-20 py-1.5 overflow-hidden">
                  {statusOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleStatusSelect(opt)}
                      className={`w-full text-left px-4 py-2.5 text-[13px] transition-colors cursor-pointer ${statusFilter === opt ? "bg-orange-50 text-orange-600 font-bold" : "text-gray-700 hover:bg-gray-50"}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 min-[900px]:grid-cols-2 min-[1400px]:grid-cols-3 gap-5 sm:gap-6">
        {filtered.map((course) => (
          <div key={course.id} className="w-full flex justify-center">
            <div className="w-full max-w-[500px] min-[900px]:max-w-full">
              <CourseCard course={course as Course} />
            </div>
          </div>
        ))}
      </div>

      {/* --- CREATE NEW COURSE MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Card */}
          <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">
                Create New Course
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body / Form */}
            <form
              className="p-6 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setIsModalOpen(false);
              }}
            >
              {/* Course Title */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <BookOpen size={16} className="text-gray-400" /> Course Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Master React in 30 Days"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1A3C34] focus:ring-2 focus:ring-[#1A3C34]/5 transition-all text-sm"
                  required
                />
              </div>

              {/* Price & Capacity */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <DollarSign size={16} className="text-gray-400" /> Price ($)
                  </label>
                  <input
                    type="number"
                    placeholder="199"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1A3C34] focus:ring-2 focus:ring-[#1A3C34]/5 transition-all text-sm"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Plus size={16} className="text-gray-400" /> Total Seats
                  </label>
                  <input
                    type="number"
                    placeholder="20"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1A3C34] focus:ring-2 focus:ring-[#1A3C34]/5 transition-all text-sm"
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <AlignLeft size={16} className="text-gray-400" /> Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell students what they will learn..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1A3C34] focus:ring-2 focus:ring-[#1A3C34]/5 transition-all text-sm resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors text-sm cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 rounded-xl bg-[#1A3C34] text-white font-semibold hover:bg-[#14302a] shadow-lg shadow-[#1A3C34]/20 transition-all active:scale-[0.98] text-sm cursor-pointer"
                >
                  Create Course
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-500 text-sm italic">
          No courses found matching your criteria.
        </div>
      )}
    </div>
  );
}

const statusOptions: (CourseStatus | "All Status")[] = [
  "All Status",
  "Active",
  "Completed",
  "Draft",
  "Pending",
  "Archived",
];
