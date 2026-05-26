import { useState } from "react";
import { Plus } from "lucide-react";
import CourseCard, {
  type Course,
} from "../../components/TeacherDashboard/groupClasses/CourseCard";
import CourseSearchBar from "../../components/TeacherDashboard/groupClasses/CourseSearchBar";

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
          Create New <Plus size={16} />
        </button>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <CourseSearchBar search={search} onSearchChange={setSearch} />
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
