import { useState } from "react";
import {
  Users,
  Calendar,
  Clock,
  Plus,
  Search,
  ChevronDown,
  MoreHorizontal,
  Pencil,
  Eye,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  useGetTutorCoursesQuery,
  useDeleteCourseMutation,
} from "@/redux/features/TeacherDashApi/Createcourse/courseApi";
import type { Course } from "@/redux/features/TeacherDashApi/Createcourse/courseTypes";
import toast from "react-hot-toast";

function CourseCard({
  course,
  onDelete,
}: {
  course: Course;
  onDelete: (id: string) => void;
}) {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Safe access with fallback values
  const enrolledCount = course.enrolledStudentCount ?? 0;
  const maxStudents = course.maxStudent ?? 1;
  const pct =
    maxStudents > 0
      ? Math.min(Math.round((enrolledCount / maxStudents) * 100), 100)
      : 0;

  const handleDelete = () => {
    onDelete(course.id);
    setDropdownOpen(false);
  };

  const handleManageCourse = () => {
    navigate(`/teacher/group-classes/${course.id}`, {
      state: { course },
    });
  };

  const handleViewStudents = () => {
    setDropdownOpen(false);
    navigate(`/teacher/group-classes/${course.id}?tab=Students`, {
      state: { course },
    });
  };

  const handleEditCourse = () => {
    setDropdownOpen(false);
    navigate(`/teacher/edit-course/${course.id}`, {
      state: { course },
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 flex flex-col gap-3 sm:gap-4">
      <h3 className="text-[14px] sm:text-[15px] md:text-[16px] font-semibold text-gray-900 line-clamp-2">
        {course.title || "Untitled Course"}
      </h3>

      {/* Enrollment Progress */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="flex items-center gap-2 text-[11px] sm:text-[12px] md:text-[13px] text-gray-500">
            <Users size={13} /> Enrolled
          </span>
          <span className="text-[11px] sm:text-[12px] md:text-[13px] font-semibold text-gray-800">
            {enrolledCount}/{maxStudents} students
          </span>
        </div>
        <div className="h-2 rounded-full bg-gray-200">
          <div
            className="h-2 rounded-full bg-[#1A3C34] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Meta */}
      <div className="space-y-1.5 sm:space-y-2">
        <div className="flex items-center justify-between text-[11px] sm:text-[12px] md:text-[13px]">
          <span className="flex items-center gap-2 text-gray-500">
            <Calendar size={13} /> Starts
          </span>
          <span className="font-semibold text-gray-800">
            {course.startDate
              ? new Date(course.startDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "Not set"}
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px] sm:text-[12px] md:text-[13px]">
          <span className="flex items-center gap-2 text-gray-500">
            <Clock size={13} /> Duration
          </span>
          <span className="font-semibold text-gray-800">
            {course.courseDuration ? `${course.courseDuration} weeks` : "—"}
          </span>
        </div>
      </div>

      {/* Price + Actions */}
      <div className="flex items-center justify-between mt-1">
        <div>
          <div className="text-[18px] sm:text-[20px] md:text-[22px] font-bold text-gray-900">
            ${course.pricePerStudent?.toLocaleString() ?? "0"}
          </div>
          <div className="text-[10px] sm:text-[11px] text-gray-500">
            Total course fee
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleManageCourse}
            className="bg-[#1A3C34] text-white px-4 sm:px-5 py-1.5 sm:py-2 rounded-xl text-[12px] sm:text-[13px] md:text-[14px] font-semibold hover:bg-[#14302a] transition-colors cursor-pointer whitespace-nowrap"
          >
            Manage Course
          </button>

          <div className="relative">
            <button
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="w-8 h-8 flex items-center justify-center rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors cursor-pointer"
            >
              <MoreHorizontal size={16} />
            </button>

            {dropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setDropdownOpen(false)}
                />
                <div className="absolute right-0 bottom-full mb-2 w-44 bg-white border border-gray-100 rounded-xl shadow-lg py-1 z-50">
                  <button
                    onClick={handleEditCourse}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <Pencil size={14} className="text-gray-400" />
                    Edit Course
                  </button>
                  <button
                    onClick={handleViewStudents}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <Eye size={14} className="text-gray-400" />
                    View Students
                  </button>
                  <div className="my-1 border-t border-gray-100" />
                  <button
                    onClick={handleDelete}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 size={14} className="text-red-400" />
                    Delete Course
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GroupClassesList() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const { data, isLoading, error } = useGetTutorCoursesQuery();
  const [deleteCourse] = useDeleteCourseMutation();

  // Safe data access
  const courses: Course[] = data?.data ?? [];

  const filtered = courses.filter(
    (c: Course) =>
      c.title?.toLowerCase().includes(search.toLowerCase()) ?? false,
  );

  const handleDelete = async (id: string) => {
    try {
      await deleteCourse(id).unwrap();
      toast.success("Course deleted successfully");
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("Failed to delete course");
    }
  };

  // Same route pattern as the "Create Course" button on PrivateLessonsPage —
  // goes straight into the wizard's first step, tagged with where the user
  // came from.
  const handleCreateCourse = () => {
    navigate("/teacher/create-course/basic-info?from=group-classes");
  };

  // Show error state
  if (error) {
    return (
      <div className="p-4 sm:p-6 md:p-8 bg-[#F9FAFB] min-h-full">
        <div className="text-center py-20">
          <div className="text-red-500 text-sm mb-2">Error loading courses</div>
          <button
            onClick={() => window.location.reload()}
            className="text-[#1A3C34] underline text-sm"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 bg-[#F9FAFB] min-h-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-5 sm:mb-6 gap-3">
        <div>
          <h1 className="text-[20px] sm:text-[24px] md:text-[28px] font-bold text-gray-900">
            Group Classes
          </h1>
          <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-500 mt-1">
            Manage your courses and cohort sessions
          </p>
        </div>
        <button
          onClick={handleCreateCourse}
          className="flex items-center gap-2 bg-[#1A3C34] text-white px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-[12px] sm:text-[13px] md:text-[14px] font-semibold hover:bg-[#14302a] transition-colors whitespace-nowrap cursor-pointer"
        >
          Create Course <Plus size={15} />
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row w-full gap-2 sm:gap-3 mb-5 sm:mb-6">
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
        <div className="flex items-center gap-1.5 sm:gap-2 bg-white border border-gray-100 rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 cursor-pointer text-[12px] sm:text-[13px] md:text-[14px] text-gray-700 justify-center md:justify-start w-fit">
          All Status <ChevronDown size={14} className="text-gray-500" />
        </div>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="text-center py-20">
          <div className="text-gray-400 text-sm">Loading courses...</div>
        </div>
      ) : (
        <div className="course-grid gap-4 sm:gap-5">
          {filtered.map((course: Course) => (
            <CourseCard
              key={course.id}
              course={course}
              onDelete={handleDelete}
            />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-20 text-gray-500 text-sm italic">
              {courses.length === 0
                ? "No courses found. Create your first course!"
                : "No courses match your search criteria."}
            </div>
          )}
        </div>
      )}

      <style>{`
        .course-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
        }
        @media (min-width: 1000px) and (max-width: 1299px) {
          .course-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (min-width: 1300px) {
          .course-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
      `}</style>
    </div>
  );
}
