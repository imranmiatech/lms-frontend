// GroupClassesPage.tsx
import { useState, useEffect, useRef } from "react";
import {
  Plus,
  Search,
  ChevronDown,
  DollarSign,
  Users,
  Calendar,
  ImageIcon,
  MoreHorizontal,
  Pencil,
  Eye,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import {
  useGetTutorGroupClassesQuery,
  useDeleteCourseMutation,
} from "@/redux/features/TeacherDashApi/Createcourse/courseApi";
import type { TutorGroupClass } from "@/redux/features/TeacherDashApi/Createcourse/courseTypes";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

// ─── Types ────────────────────────────────────────────────────────────────────
type CourseStatus = "Active" | "Completed" | "Draft" | "Pending" | "Archived";

const STATUS_OPTIONS: (CourseStatus | "All Status")[] = [
  "All Status",
  "Active",
  "Completed",
  "Draft",
  "Pending",
  "Archived",
];

// ─── StatusBadge ──────────────────────────────────────────────────────────────
function StatusBadge({ enrolled, max }: { enrolled: number; max: number }) {
  const pct = max > 0 ? Math.round((enrolled / max) * 100) : 0;
  const status = pct >= 100 ? "Full" : pct >= 70 ? "Active" : "Open";
  const styles: Record<string, string> = {
    Full: "bg-red-100 text-red-700",
    Active: "bg-green-100 text-green-700",
    Open: "bg-blue-100 text-blue-700",
  };
  return (
    <span
      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${styles[status]}`}
    >
      {status}
    </span>
  );
}

// ─── CourseCard ───────────────────────────────────────────────────────────────
interface CourseCardProps {
  course: TutorGroupClass;
  onEdit: (course: TutorGroupClass) => void;
  onViewStudents: (course: TutorGroupClass) => void;
  onDelete: (id: string) => void;
}

function CourseCard({
  course,
  onEdit,
  onViewStudents,
  onDelete,
}: CourseCardProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const enrolled = course.enrolled?.current ?? 0;
  const total = course.enrolled?.max ?? 0;
  const completion = course.progress?.percentage ?? 0;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    if (dropdownOpen)
      document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  return (
    <div className="relative">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full">
        {/* Image */}
        <div className="relative">
          {course.image ? (
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-44 object-cover"
            />
          ) : (
            <div className="w-full h-44 bg-gray-100 flex items-center justify-center">
              <ImageIcon size={32} className="text-gray-300" />
            </div>
          )}
          <div className="absolute top-3 left-3">
            <StatusBadge enrolled={enrolled} max={total} />
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 flex flex-col gap-3 flex-1">
          <h3 className="text-[15px] sm:text-[16px] font-bold text-gray-900 leading-snug">
            {course.title}
          </h3>

          {/* Progress */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-gray-500">
                Course Completion
              </span>
              {completion === 100 ? (
                <span className="text-[11px] font-semibold text-green-600">
                  Completed
                </span>
              ) : (
                <span className="text-[11px] font-semibold text-gray-700">
                  {completion}%
                </span>
              )}
            </div>
            <div className="h-1.5 rounded-full bg-gray-100">
              <div
                className="h-1.5 rounded-full transition-all"
                style={{
                  width: `${completion}%`,
                  backgroundColor: completion === 100 ? "#22c55e" : "#f97316",
                }}
              />
            </div>
          </div>

          {/* Meta */}
          <div className="space-y-1.5 text-[12px] sm:text-[13px]">
            <div className="flex items-center justify-between text-gray-500">
              <span className="flex items-center gap-2">
                <Calendar size={13} /> Next class
              </span>
              <span className="font-semibold text-gray-800">
                {course.nextClass?.dateLabel
                  ? `${course.nextClass.dateLabel}, ${course.nextClass.time}`
                  : "—"}
              </span>
            </div>
            <div className="flex items-center justify-between text-gray-500">
              <span className="flex items-center gap-2">
                <DollarSign size={13} /> Price
              </span>
              <span className="font-semibold text-gray-800">
                {course.price}
              </span>
            </div>
            <div className="flex items-center justify-between text-gray-500">
              <span className="flex items-center gap-2">
                <Users size={13} /> Enrolled
              </span>
              <span className="font-semibold text-gray-800">
                {enrolled}/{total} students
              </span>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center gap-2 mt-auto pt-1">
            <button
              onClick={() =>
                navigate(`/teacher/group-classes/${course.courseId}`)
              }
              className="flex-1 bg-[#1A3C34] text-white py-2 rounded-xl text-[13px] font-semibold hover:bg-[#14302a] transition-colors cursor-pointer"
            >
              Manage Course
            </button>

            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors cursor-pointer"
              >
                <MoreHorizontal size={16} />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 bottom-full mb-2 w-44 bg-white border border-gray-100 rounded-xl shadow-lg py-1 z-50 animate-in fade-in slide-in-from-bottom-2">
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      onEdit(course);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <Pencil size={14} className="text-gray-400" /> Edit Course
                  </button>
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      onViewStudents(course);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <Eye size={14} className="text-gray-400" /> View Students
                  </button>
                  <div className="my-1 border-t border-gray-100" />
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      setShowDeleteConfirm(true);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 size={14} className="text-red-400" /> Delete Course
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* DELETE CONFIRMATION */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowDeleteConfirm(false)}
          />
          <div className="relative bg-white w-full max-w-[340px] rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-200">
            <div className="w-14 h-14 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-4">
              <AlertTriangle size={28} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Delete Course?</h3>
            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              Are you sure you want to delete{" "}
              <span className="font-semibold">"{course.title}"</span>? This
              action cannot be undone.
            </p>
            <div className="flex gap-3 mt-6 w-full">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-semibold text-[13px] hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onDelete(course.courseId);
                  setShowDeleteConfirm(false);
                }}
                className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 text-white font-semibold text-[13px] hover:bg-red-700 transition-colors cursor-pointer shadow-lg shadow-red-200"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function GroupClassesPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<CourseStatus | "All Status">(
    "All Status",
  );
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);

  const { data, isLoading } = useGetTutorGroupClassesQuery({
    search: search || undefined,
    status: statusFilter === "All Status" ? "all" : statusFilter.toLowerCase(),
  });
  const [deleteCourse] = useDeleteCourseMutation();

  const courses = data?.data ?? [];
  const filtered = courses;

  const handleDelete = async (id: string) => {
    try {
      await deleteCourse(id).unwrap();
      toast.success("Course deleted successfully");
    } catch {
      toast.error("Failed to delete course");
    }
  };

  const handleCreateCourse = () => {
    navigate("/teacher/create-course/basic-info?from=group-classes");
  };

  return (
    <div className="bg-[#F9FAFB] min-h-full max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-[28px] font-medium text-gray-900 leading-tight">
            Group Classes
          </h1>
          <p className="text-[12px] sm:text-[14px] text-gray-500 mt-1">
            Manage your courses and sessions
          </p>
        </div>
        <button
          onClick={handleCreateCourse}
          className="flex items-center cursor-pointer justify-center gap-2 bg-[#1A3C34] text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-[12px] sm:text-[14px] font-semibold hover:bg-[#14302a] transition-all active:scale-95 whitespace-nowrap w-fit self-start sm:self-auto shadow-sm"
        >
          Create Course <Plus size={16} />
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row items-start sm:items-stretch gap-3 mb-8">
        <div className="w-full sm:flex-1 bg-white border border-gray-200 rounded-xl px-4 py-2 sm:p-2.5 shadow-sm flex items-center">
          <div className="flex-1 flex items-center gap-3 bg-[#F9FAFB] px-3 py-2 rounded-xl">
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
        <div className="relative">
          <button
            onClick={() => setIsStatusDropdownOpen(!isStatusDropdownOpen)}
            className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-2.5 sm:py-3 text-[12px] sm:text-[14px] text-gray-700 min-w-[140px] justify-between hover:bg-gray-50 transition-colors cursor-pointer shadow-sm"
          >
            {statusFilter}
            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform duration-200 ${isStatusDropdownOpen ? "rotate-180" : ""}`}
            />
          </button>
          {isStatusDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsStatusDropdownOpen(false)}
              />
              <div className="absolute top-full right-0 mt-2 w-[160px] bg-white border border-gray-200 rounded-xl shadow-xl z-20 py-1.5 overflow-hidden">
                {STATUS_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setStatusFilter(opt as CourseStatus | "All Status");
                      setIsStatusDropdownOpen(false);
                    }}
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

      {/* Course Grid */}
      {isLoading ? (
        <div className="text-center py-20 text-gray-400 text-sm">
          Loading courses...
        </div>
      ) : (
        <div className="grid grid-cols-1 min-[900px]:grid-cols-2 min-[1400px]:grid-cols-3 gap-5 sm:gap-6">
          {filtered.map((course: TutorGroupClass) => (
            <CourseCard
              key={course.courseId}
              course={course}
              onDelete={handleDelete}
              onEdit={(c: TutorGroupClass) =>
                navigate(`/teacher/edit-course/${c.courseId}`)
              }
              onViewStudents={(c: TutorGroupClass) =>
                navigate(`/teacher/group-classes/${c.courseId}?tab=Students`)
              }
            />
          ))}
        </div>
      )}

      {!isLoading && filtered.length === 0 && (
        <div className="text-center py-20 text-gray-500 text-sm italic">
          No courses found matching your criteria.
        </div>
      )}
    </div>
  );
}
