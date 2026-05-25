import { useState } from "react";
import {
  Users,
  Calendar,
  Clock,
  Plus,
  Search,
  ChevronDown,
} from "lucide-react";

interface Course {
  id: number;
  title: string;
  enrolled: number;
  total: number;
  startDate: string;
  duration: string;
  price: number;
}

const COURSES: Course[] = [
  {
    id: 1,
    title: "Web Development Bootcamp",
    enrolled: 12,
    total: 15,
    startDate: "May 20, 2026",
    duration: "6 weeks",
    price: 108,
  },
  {
    id: 2,
    title: "Complex Math",
    enrolled: 8,
    total: 15,
    startDate: "May 24, 2026",
    duration: "8 weeks",
    price: 206,
  },
  {
    id: 3,
    title: "Web Development Bootcamp",
    enrolled: 4,
    total: 15,
    startDate: "May 31, 2026",
    duration: "3 weeks",
    price: 69,
  },
];

function CourseCard({ course }: { course: Course }) {
  const pct = Math.round((course.enrolled / course.total) * 100);
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col gap-4">
      <h3 className="text-[16px] font-semibold text-gray-900">
        {course.title}
      </h3>

      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="flex items-center gap-2 text-[13px] text-gray-500">
            <Users size={14} /> Enrolled
          </span>
          <span className="text-[13px] font-semibold text-gray-800">
            {course.enrolled}/{course.total} students
          </span>
        </div>
        <div className="h-2 rounded-full bg-gray-200">
          <div
            className="h-2 rounded-full bg-[#1A3C34]"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-[13px]">
          <span className="flex items-center gap-2 text-gray-500">
            <Calendar size={14} /> Starts
          </span>
          <span className="font-semibold text-gray-800">
            {course.startDate}
          </span>
        </div>
        <div className="flex items-center justify-between text-[13px]">
          <span className="flex items-center gap-2 text-gray-500">
            <Clock size={14} /> Duration
          </span>
          <span className="font-semibold text-gray-800">{course.duration}</span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-1">
        <div>
          <div className="text-[22px] font-bold text-gray-900">
            ${course.price}
          </div>
          <div className="text-[11px] text-gray-500">Total course fee</div>
        </div>
        <button className="border border-gray-900 text-gray-900 px-6 py-2 rounded-xl text-[14px] font-semibold hover:bg-gray-50 transition-colors">
          Enroll
        </button>
      </div>
    </div>
  );
}

export default function GroupClassesList() {
  const [search, setSearch] = useState("");

  const filtered = COURSES.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="p-8 bg-[#F9FAFB] min-h-full">
      {/* Page Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-[28px] font-bold text-gray-900">Group Classes</h1>
          <p className="text-[14px] text-gray-500 mt-1">
            Manage your courses and cohort sessions
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#1A3C34] text-white px-5 py-2.5 rounded-xl text-[14px] font-semibold hover:bg-[#14302a] transition-colors">
          Create Course <Plus size={16} />
        </button>
      </div>

      {/* Search + Filter */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center gap-3 mb-6">
        <Search size={18} className="text-gray-400 shrink-0" />
        <input
          type="text"
          placeholder="Search by name or subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 text-[14px] text-gray-700 outline-none placeholder-gray-400"
        />
        <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 cursor-pointer text-[14px] text-gray-700 whitespace-nowrap">
          All Status <ChevronDown size={16} className="text-gray-500" />
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
