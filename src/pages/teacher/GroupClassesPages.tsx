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
  Clock,
  Upload,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  ImageIcon,
} from "lucide-react";
import CourseCard, {
  type Course,
} from "../../components/TeacherDashboard/groupClasses/CourseCard";

type CourseStatus = "Active" | "Completed" | "Draft" | "Pending" | "Archived";

interface GroupCourse extends Omit<Course, "status"> {
  status: CourseStatus;
}

const INITIAL_COURSES: GroupCourse[] = [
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
  nextLesson: "",
  image: "",
  status: "Active" as CourseStatus,
};

export default function GroupClassesPage() {
  const [courses, setCourses] = useState<GroupCourse[]>(INITIAL_COURSES);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<CourseStatus | "All Status">(
    "All Status",
  );
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isModalOpen]);

  const filtered = courses.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "All Status" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusSelect = (status: CourseStatus | "All Status") => {
    setStatusFilter(status);
    setIsDropdownOpen(false);
  };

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

  // ✅ ফাইল থেকে base64 image বানানো
  const handleImageFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setForm((prev) => ({ ...prev, image: e.target?.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleImageFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleImageFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleSubmit = () => {
    const newCourse: GroupCourse = {
      id: Date.now(),
      title: form.title || "Untitled Course",
      description: form.description,
      price: parseFloat(form.price) || 0,
      total: parseInt(form.totalSeats) || 0,
      enrolled: 0,
      completion: 0,
      nextClass: form.nextClass || "TBD",
      nextLesson: form.nextLesson || "TBD",
      totalEarning: 0,
      status: form.status,
      image:
        form.image ||
        "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=400&h=220&fit=crop",
    };
    setCourses((prev) => [newCourse, ...prev]);
    handleCloseModal();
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
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleStatusSelect(opt)}
                      className={`w-full text-left px-4 py-2.5 text-[13px] transition-colors cursor-pointer ${
                        statusFilter === opt
                          ? "bg-orange-50 text-orange-600 font-bold"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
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

      {/* Course Grid */}
      <div className="grid grid-cols-1 min-[900px]:grid-cols-2 min-[1400px]:grid-cols-3 gap-5 sm:gap-6">
        {filtered.map((course) => (
          <div key={course.id} className="w-full flex justify-center">
            <div className="w-full max-w-[500px] min-[900px]:max-w-full">
              <CourseCard course={course as Course} />
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-500 text-sm italic">
          No courses found matching your criteria.
        </div>
      )}

      {/* ===== CREATE COURSE MODAL ===== */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={handleCloseModal}
          />

          <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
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
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold shrink-0 transition-all ${
                            isDone
                              ? "bg-[#1A3C34] text-white"
                              : isActive
                                ? "bg-[#1A3C34] text-white ring-4 ring-[#1A3C34]/20"
                                : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {isDone ? <CheckCircle2 size={14} /> : stepNum}
                        </div>
                        <span
                          className={`text-[12px] font-medium whitespace-nowrap ${
                            isActive ? "text-gray-900" : "text-gray-400"
                          }`}
                        >
                          {label}
                        </span>
                      </div>
                      {i < STEP_LABELS.length - 1 && (
                        <div
                          className={`h-[1.5px] flex-1 mx-1 rounded-full transition-all ${
                            step > stepNum ? "bg-[#1A3C34]" : "bg-gray-200"
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto flex-1 px-6 py-5">
              {/* ── STEP 1: Course Info ── */}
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

                  {/* ✅ Image Upload Section */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <ImageIcon size={15} className="text-gray-400" /> Cover
                      Image
                    </label>

                    {form.image ? (
                      /* Image Preview */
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
                      /* Drag & Drop Upload Zone */
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        className={`w-full h-36 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                          isDragging
                            ? "border-[#1A3C34] bg-[#1A3C34]/5"
                            : "border-gray-200 hover:border-[#1A3C34]/50 hover:bg-gray-50"
                        }`}
                      >
                        <div
                          className={`p-2.5 rounded-full transition-colors ${isDragging ? "bg-[#1A3C34]/10" : "bg-gray-100"}`}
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

                    {/* Hidden file input */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileInput}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-gray-700">
                      Status
                    </label>
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1A3C34] focus:ring-2 focus:ring-[#1A3C34]/10 transition-all text-sm bg-white cursor-pointer"
                    >
                      {(["Active", "Draft", "Pending"] as CourseStatus[]).map(
                        (s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                </div>
              )}

              {/* ── STEP 2: Schedule & Seats ── */}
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

                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                      <Clock size={15} className="text-gray-400" /> Next Lesson
                      Time
                    </label>
                    <input
                      type="text"
                      name="nextLesson"
                      value={form.nextLesson}
                      onChange={handleChange}
                      placeholder="e.g. 3 pm"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#1A3C34] focus:ring-2 focus:ring-[#1A3C34]/10 transition-all text-sm"
                    />
                  </div>
                </div>
              )}

              {/* ── STEP 3: Preview ── */}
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
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[15px] font-bold text-gray-900 leading-tight">
                          {form.title || "Untitled Course"}
                        </h3>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                            form.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : form.status === "Draft"
                                ? "bg-gray-100 text-gray-600"
                                : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {form.status}
                        </span>
                      </div>
                      <p className="text-[13px] text-gray-500 leading-relaxed line-clamp-2">
                        {form.description || "No description provided."}
                      </p>
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {[
                          {
                            icon: <DollarSign size={13} />,
                            label: "Price",
                            value: form.price ? `$${form.price}` : "—",
                          },
                          {
                            icon: <Users size={13} />,
                            label: "Seats",
                            value: form.totalSeats || "—",
                          },
                          {
                            icon: <Calendar size={13} />,
                            label: "Next Class",
                            value: form.nextClass || "TBD",
                          },
                          {
                            icon: <Clock size={13} />,
                            label: "Next Lesson",
                            value: form.nextLesson || "TBD",
                          },
                        ].map(({ icon, label, value }) => (
                          <div
                            key={label}
                            className="bg-gray-50 rounded-xl px-3 py-2.5 flex items-center gap-2"
                          >
                            <span className="text-gray-400">{icon}</span>
                            <div>
                              <p className="text-[10px] text-gray-400">
                                {label}
                              </p>
                              <p className="text-[12px] font-semibold text-gray-800 truncate">
                                {value}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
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
                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1A3C34] text-white font-semibold hover:bg-[#14302a] shadow-lg shadow-[#1A3C34]/20 transition-all active:scale-[0.98] text-sm cursor-pointer"
                >
                  <CheckCircle2 size={16} /> Publish Course
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
