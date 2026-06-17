// GroupClassesPage.tsx
import { useState, useEffect, useRef } from "react";
import {
  Plus,
  Search,
  ChevronDown,
  X,
  BookOpen,
  DollarSign,
  AlignLeft,
  Users,
  Calendar,
  Upload,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  ImageIcon,
  MoreHorizontal,
  Pencil,
  Eye,
  Trash2,
  AlertTriangle,
} from "lucide-react";
import {
  useGetTutorGroupClassesQuery,
  useCreateCourseMutation,
  useDeleteCourseMutation,
} from "@/redux/features/TeacherDashApi/Createcourse/courseApi";
import type {
  TutorGroupClass,
  CoursePayload,
} from "@/redux/features/TeacherDashApi/Createcourse/courseTypes";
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

const STEP_LABELS = ["Course Info", "Schedule & Seats", "Preview"];

const DEFAULT_FORM = {
  title: "",
  description: "",
  price: "",
  totalSeats: "",
  nextClass: "",
  image: "",
};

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
                {course.nextClass?.dateLabel ? `${course.nextClass.dateLabel}, ${course.nextClass.time}` : "—"}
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
              onClick={() => navigate(`/teacher/group-classes/${course.courseId}`)}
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
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<CourseStatus | "All Status">(
    "All Status",
  );
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data, isLoading } = useGetTutorGroupClassesQuery({
    search: search || undefined,
    status: statusFilter === "All Status" ? "all" : statusFilter.toLowerCase(),
  });
  const [createCourse, { isLoading: isCreating }] = useCreateCourseMutation();
  const [deleteCourse] = useDeleteCourseMutation();

  const courses = data?.data ?? [];

  // FIXED: No longer need local filtering since the backend handles it via search/status params
  const filtered = courses;

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  const handleOpenModal = () => {
    setForm(DEFAULT_FORM);
    setStep(1);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setStep(1);
    setForm(DEFAULT_FORM);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) =>
      setForm((prev) => ({ ...prev, image: e.target?.result as string }));
    reader.readAsDataURL(file);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteCourse(id).unwrap();
      toast.success("Course deleted successfully");
    } catch {
      toast.error("Failed to delete course");
    }
  };

  const handleSubmit = async () => {
    const payload: CoursePayload = {
      title: form.title || "Untitled Course",
      category: "Programming",
      description: form.description,
      extraInfos: [],
      topics: [],
      requirement: "",
      image: form.image || "",
      curriculums: [],
      startDate: form.nextClass
        ? new Date(form.nextClass).toISOString()
        : new Date().toISOString(),
      time: "14:00",
      timeZone: "UTC-5 (EST)",
      classDuration: 60,
      language: "English",
      courseDuration: 8,
      pricePerStudent: parseFloat(form.price) || 0,
      minStudent: 1,
      maxStudent: parseInt(form.totalSeats) || 20,
      enrollmentDeadline: new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000,
      ).toISOString(),
    };

    try {
      await createCourse(payload).unwrap();
      toast.success("Course created successfully!");
      handleCloseModal();
    } catch {
      toast.error("Failed to create course. Please try again.");
    }
  };

  const isStep1Valid =
    form.title.trim() !== "" && form.description.trim() !== "";
  const isStep2Valid = form.price !== "" && form.totalSeats !== "";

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
          onClick={handleOpenModal}
          className="flex items-center cursor-pointer justify-center gap-2 bg-[#1A3C34] text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-[12px] sm:text-[14px] font-semibold hover:bg-[#14302a] transition-all active:scale-95 whitespace-nowrap w-fit self-start sm:self-auto shadow-sm"
        >
          Create New <Plus size={16} />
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
              onEdit={(c: TutorGroupClass) => console.log("Edit:", c.title)}
              onViewStudents={(c: TutorGroupClass) =>
                console.log("View students:", c.title)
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

      {/* CREATE COURSE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={handleCloseModal}
          />
          <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Create New Course
                </h2>
                <p className="text-[12px] text-gray-400 mt-0.5">
                  Step {step} of 3 — {STEP_LABELS[step - 1]}
                </p>
              </div>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Step Indicator */}
            <div className="px-6 pt-4 shrink-0">
              <div className="flex items-center gap-2">
                {STEP_LABELS.map((label, i) => {
                  const stepNum = i + 1;
                  const isActive = step === stepNum;
                  const isDone = step > stepNum;
                  return (
                    <div key={label} className="flex items-center gap-2 flex-1">
                      <div className="flex items-center gap-2 flex-1">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 transition-all ${isDone ? "bg-[#1A3C34] text-white" : isActive ? "bg-[#1A3C34] text-white ring-4 ring-[#1A3C34]/20" : "bg-gray-100 text-gray-400"}`}
                        >
                          {isDone ? <CheckCircle2 size={14} /> : stepNum}
                        </div>
                        <span
                          className={`text-[12px] font-medium whitespace-nowrap ${isActive ? "text-gray-900" : "text-gray-400"}`}
                        >
                          {label}
                        </span>
                      </div>
                      {i < STEP_LABELS.length - 1 && (
                        <div
                          className={`h-[1.5px] flex-1 mx-1 rounded-full transition-all ${step > stepNum ? "bg-[#1A3C34]" : "bg-gray-200"}`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto flex-1 px-6 py-5">
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <BookOpen size={15} className="text-gray-400" /> Course
                      Title *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={form.title}
                      onChange={handleChange}
                      placeholder="e.g. Master React in 30 Days"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1A3C34] focus:ring-2 focus:ring-[#1A3C34]/10 transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <AlignLeft size={15} className="text-gray-400" />{" "}
                      Description *
                    </label>
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Tell students what they will learn..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1A3C34] focus:ring-2 focus:ring-[#1A3C34]/10 transition-all text-sm resize-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <ImageIcon size={15} className="text-gray-400" /> Cover
                      Image
                    </label>
                    {form.image ? (
                      <div className="relative rounded-xl overflow-hidden border border-gray-200 group">
                        <img
                          src={form.image}
                          alt="Cover Preview"
                          className="w-full h-40 object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="bg-white text-gray-800 text-[12px] font-semibold px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                          >
                            Change
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, image: "" }))
                            }
                            className="bg-red-500 text-white text-[12px] font-semibold px-3 py-1.5 rounded-lg hover:bg-red-600 transition-colors cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        onDrop={(e) => {
                          e.preventDefault();
                          setIsDragging(false);
                          const f = e.dataTransfer.files?.[0];
                          if (f) handleImageFile(f);
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragging(true);
                        }}
                        onDragLeave={() => setIsDragging(false)}
                        className={`w-full h-36 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${isDragging ? "border-[#1A3C34] bg-[#1A3C34]/5" : "border-gray-200 hover:border-[#1A3C34]/50 hover:bg-gray-50"}`}
                      >
                        <div
                          className={`p-2.5 rounded-full ${isDragging ? "bg-[#1A3C34]/10" : "bg-gray-100"}`}
                        >
                          <Upload
                            size={20}
                            className={
                              isDragging ? "text-[#1A3C34]" : "text-gray-400"
                            }
                          />
                        </div>
                        <div className="text-center">
                          <p className="text-[13px] font-semibold text-gray-700">
                            Click to upload or drag & drop
                          </p>
                          <p className="text-[11px] text-gray-400 mt-0.5">
                            PNG, JPG, WEBP — max 5MB
                          </p>
                        </div>
                      </div>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleImageFile(f);
                      }}
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <DollarSign size={15} className="text-gray-400" /> Price
                        ($) *
                      </label>
                      <input
                        type="number"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        placeholder="199"
                        min="0"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1A3C34] focus:ring-2 focus:ring-[#1A3C34]/10 transition-all text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                        <Users size={15} className="text-gray-400" /> Total
                        Seats *
                      </label>
                      <input
                        type="number"
                        name="totalSeats"
                        value={form.totalSeats}
                        onChange={handleChange}
                        placeholder="20"
                        min="1"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1A3C34] focus:ring-2 focus:ring-[#1A3C34]/10 transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <Calendar size={15} className="text-gray-400" /> Next
                      Class Date & Time
                    </label>
                    <input
                      type="text"
                      name="nextClass"
                      value={form.nextClass}
                      onChange={handleChange}
                      placeholder="e.g. May 24, 2:20 pm"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1A3C34] focus:ring-2 focus:ring-[#1A3C34]/10 transition-all text-sm"
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <p className="text-sm text-gray-500">
                    Review your course before publishing.
                  </p>
                  <div className="rounded-2xl border border-gray-200 overflow-hidden">
                    {form.image ? (
                      <img
                        src={form.image}
                        alt="Course Cover"
                        className="w-full h-36 object-cover"
                      />
                    ) : (
                      <div className="w-full h-36 bg-gray-100 flex items-center justify-center text-gray-400 text-sm gap-2">
                        <ImageIcon size={18} /> No image provided
                      </div>
                    )}
                    <div className="p-4 space-y-3">
                      <h3 className="text-[15px] font-bold text-gray-900 leading-tight">
                        {form.title || "Untitled Course"}
                      </h3>
                      <p className="text-[13px] text-gray-500 leading-relaxed line-clamp-2">
                        {form.description || "No description provided."}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-gray-100 shrink-0 flex gap-3">
              {step > 1 ? (
                <button
                  onClick={() => setStep((s) => s - 1)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors text-sm cursor-pointer"
                >
                  <ChevronLeft size={16} /> Back
                </button>
              ) : (
                <button
                  onClick={handleCloseModal}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors text-sm cursor-pointer"
                >
                  Cancel
                </button>
              )}
              {step < 3 ? (
                <button
                  onClick={() => setStep((s) => s + 1)}
                  disabled={step === 1 ? !isStep1Valid : !isStep2Valid}
                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1A3C34] text-white font-semibold hover:bg-[#14302a] transition-all text-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isCreating}
                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1A3C34] text-white font-semibold hover:bg-[#14302a] shadow-lg shadow-[#1A3C34]/20 transition-all active:scale-[0.98] text-sm cursor-pointer disabled:opacity-60"
                >
                  <CheckCircle2 size={16} />
                  {isCreating ? "Publishing..." : "Publish Course"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
