import { useState } from "react";
import { Plus, Search, ChevronDown } from "lucide-react";
import CourseCard, {
  type Course,
} from "../../components/TeacherDashboard/groupClasses/CourseCard";

const COURSES: Course[] = [
  {
    id: 1,
    title: "Data Science Bootcamp",
    enrolled: 8,
    total: 15,
    nextClass: "May 24, 2:20 pm",
    price: 206,
    completion: 65,
    status: "Active",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=220&fit=crop",
    description:
      "A comprehensive, project-driven bootcamp covering the full web development stack. You'll build real-world applications from scratch — from HTML/CSS foundations to React and Node.js backends.",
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
      "A comprehensive, project-driven bootcamp covering the full web development stack. You'll build real-world applications from scratch — from HTML/CSS foundations to React and Node.js backends.",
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
    description:
      "A comprehensive, project-driven bootcamp covering the full web development stack. You'll build real-world applications from scratch — from HTML/CSS foundations to React and Node.js backends.",
    totalEarning: 2630,
    nextLesson: "3 pm",
  },
];

export default function GroupClassesPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Status options
  const statusOptions = [
    "All Status",
    "Active",
    "Completed",
    "Draft",
    "Pending",
    "Archived",
  ];

  // Filtered courses based on both search and status
  const filtered = COURSES.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "All Status" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Handle status selection
  const handleStatusSelect = (status: string) => {
    setStatusFilter(status);
    setIsDropdownOpen(false);
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 bg-[#F9FAFB] min-h-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-5 sm:mb-6 gap-3">
        <div>
          <h1 className="text-[20px] sm:text-[24px] md:text-[28px] font-bold text-gray-900">
            Group Classes
          </h1>
          <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-500 mt-1">
            Manage your courses and cohort sessions
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#1A3C34] text-white px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-[12px] sm:text-[13px] md:text-[14px] font-semibold hover:bg-[#14302a] transition-colors whitespace-nowrap">
          Create New <Plus size={16} />
        </button>
      </div>

      {/* Search Bar & Filter */}
      <div className="relative flex flex-col lg:flex-row items-stretch lg:items-center gap-2 sm:gap-3 mb-5 sm:mb-6">
        {/* Search Input */}
        <div className="flex-1 flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5">
          <Search size={16} className="text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Search by name or subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 outline-none placeholder-gray-400 bg-transparent"
          />
        </div>

        {/* All Status Button with Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-1.5 sm:gap-2 bg-white border border-gray-200 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 cursor-pointer text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 justify-center lg:justify-start min-w-[130px]"
          >
            {statusFilter}{" "}
            <ChevronDown
              size={14}
              className={`text-gray-500 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <>
              {/* Backdrop */}
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsDropdownOpen(false)}
              />
              {/* Dropdown Options */}
              <div className="absolute top-full left-0 mt-1 w-full min-w-[150px] bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">
                {statusOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleStatusSelect(option)}
                    className={`w-full text-left px-4 py-2 text-[13px] sm:text-[14px] hover:bg-gray-50 transition-colors ${
                      statusFilter === option
                        ? "bg-orange-50 text-orange-600 font-medium"
                        : "text-gray-700"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-[1400px]:grid-cols-3 gap-4 sm:gap-5">
        {filtered.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      {/* No results message */}
      {filtered.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-[14px]">
            No courses found matching your criteria.
          </p>
        </div>
      )}
    </div>
  );
}
