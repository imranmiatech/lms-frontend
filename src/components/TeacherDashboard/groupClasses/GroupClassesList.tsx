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
    <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 flex flex-col gap-3 sm:gap-4">
      <h3 className="text-[14px] sm:text-[15px] md:text-[16px] font-semibold text-gray-900">
        {course.title}
      </h3>

      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="flex items-center gap-2 text-[11px] sm:text-[12px] md:text-[13px] text-gray-500">
            <Users size={13} /> Enrolled
          </span>
          <span className="text-[11px] sm:text-[12px] md:text-[13px] font-semibold text-gray-800">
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

      <div className="space-y-1.5 sm:space-y-2">
        <div className="flex items-center justify-between text-[11px] sm:text-[12px] md:text-[13px]">
          <span className="flex items-center gap-2 text-gray-500">
            <Calendar size={13} /> Starts
          </span>
          <span className="font-semibold text-gray-800">
            {course.startDate}
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px] sm:text-[12px] md:text-[13px]">
          <span className="flex items-center gap-2 text-gray-500">
            <Clock size={13} /> Duration
          </span>
          <span className="font-semibold text-gray-800">{course.duration}</span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-1">
        <div>
          <div className="text-[18px] sm:text-[20px] md:text-[22px] font-bold text-gray-900">
            ${course.price}
          </div>
          <div className="text-[10px] sm:text-[11px] text-gray-500">
            Total course fee
          </div>
        </div>
        <button className="border border-gray-900 text-gray-900 px-4 sm:px-6 py-1.5 sm:py-2 rounded-xl text-[12px] sm:text-[13px] md:text-[14px] font-semibold hover:bg-gray-50 transition-colors">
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
    <div className="p-4 sm:p-6 md:p-8 bg-[#F9FAFB] min-h-full">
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
          Create Course <Plus size={15} />
        </button>
      </div>

      {/* ✅ 100% ফোর্স করা - সব ডিভাইসেই বাটন নিচে থাকবে */}
      <div className="flex flex-col w-full gap-2 sm:gap-3 mb-5 sm:mb-6">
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
        <div className="flex items-center gap-1.5 sm:gap-2 bg-white border border-gray-100 rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 cursor-pointer text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 justify-center md:justify-start">
          All Status <ChevronDown size={14} className="text-gray-500" />
        </div>
      </div>

      <div className="course-grid gap-4 sm:gap-5">
        {filtered.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      <style>{`
        .course-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
        }
        
        /* 1000px - 1299px: 2 কলাম */
        @media (min-width: 1000px) and (max-width: 1299px) {
          .course-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        
        /* 1300px+: 3 কলাম */
        @media (min-width: 1300px) {
          .course-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
      `}</style>
    </div>
  );
}
