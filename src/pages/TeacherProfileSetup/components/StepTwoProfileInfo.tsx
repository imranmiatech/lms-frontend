import { useState, useRef } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Upload,
  Pencil,
  Trash2,
  Clock,
  ChevronDown,
} from "lucide-react";
import sampleProfilePhoto from "@/assets/sample_profile_photo.png";

interface StepTwoProfileInfoProps {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  isSubmitting: boolean;
  onSubmit: () => Promise<void>;
  onPrev: () => void;
}

interface Education {
  id: number;
  school: string;
  country: string;
  city: string;
  degree: string;
  passingYear: string;
}

const StepTwoProfileInfo = ({
  formData,
  setFormData,
  isSubmitting,
  onSubmit,
  onPrev,
}: StepTwoProfileInfoProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const [draggedId, setDraggedId] = useState<number | null>(null);

  // Modal State
  const [isEduModalOpen, setIsEduModalOpen] = useState(false);
  const [editingEduId, setEditingEduId] = useState<number | null>(null);
  const [eduForm, setEduForm] = useState({
    school: "",
    country: "",
    city: "",
    degree: "",
    passingYear: "",
  });

  const toggleDay = (day: string) => {
    const days = formData.availabilityDays.includes(day)
      ? formData.availabilityDays.filter((d: string) => d !== day)
      : [...formData.availabilityDays, day];
    setFormData((prev: any) => ({
      ...prev,
      availabilityDays: days,
    }));
  };

  const daysOfWeek = [
    "Saturday",
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ];

  const openAddEduModal = () => {
    setEditingEduId(null);
    setEduForm({
      school: "",
      country: "",
      city: "",
      degree: "",
      passingYear: "",
    });
    setIsEduModalOpen(true);
  };

  const openEditEduModal = (edu: Education) => {
    setEditingEduId(edu.id);
    setEduForm({
      school: edu.school,
      country: edu.country,
      city: edu.city,
      degree: edu.degree,
      passingYear: edu.passingYear,
    });
    setIsEduModalOpen(true);
  };

  const handleSaveEdu = () => {
    if (editingEduId) {
      setFormData((prev: any) => ({
        ...prev,
        education: prev.education.map((e: any) =>
          e.id === editingEduId ? { ...e, ...eduForm } : e,
        ),
      }));
    } else {
      setFormData((prev: any) => ({
        ...prev,
        education: [...prev.education, { id: Date.now(), ...eduForm }],
      }));
    }
    setIsEduModalOpen(false);
  };

  const handleRemoveEducation = (id: number) => {
    setFormData((prev: any) => ({
      ...prev,
      education: prev.education.filter((e: any) => e.id !== id),
    }));
  };

  const handleDragStart = (e: React.DragEvent, id: number) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent, targetId: number) => {
    e.preventDefault();
    if (draggedId === null || draggedId === targetId) return;

    const draggedIndex = formData.education.findIndex((edu: any) => edu.id === draggedId);
    const targetIndex = formData.education.findIndex((edu: any) => edu.id === targetId);

    const newEducations = [...formData.education];
    const [removed] = newEducations.splice(draggedIndex, 1);
    newEducations.splice(targetIndex, 0, removed);
    setFormData((prev: any) => ({
      ...prev,
      education: newEducations,
    }));
  };

  const handleDragEnd = () => {
    setDraggedId(null);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) {
          setFormData((prev: any) => ({
            ...prev,
            photoUrl: reader.result as string,
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev: any) => ({
        ...prev,
        introVideoFile: file,
      }));
    }
  };

  return (
    <>
      <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#111111] mb-8">
        Profile Information
      </h2>

      <div className="space-y-8">
        {/* Profile Photo */}
        <div className="flex items-start gap-4">
          <div className="w-[85px] h-[85px] rounded-[10px] overflow-hidden bg-[#F3F4F6] shrink-0 border border-gray-100 shadow-sm">
            <img
              src={formData.photoUrl || sampleProfilePhoto}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center h-[85px] gap-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="bg-[#6B7280] hover:bg-[#4B5563] text-white text-[13px] font-medium px-4 py-2 rounded-[6px] transition w-fit cursor-pointer"
            >
              Change Photo
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoChange}
            />
            <p className="text-[12px] text-[#6B7280]">
              JPG, PNG or GIF. Max size 2MB.
            </p>
          </div>
        </div>

        <hr className="border-[#F3F4F6]" />

        {/* Upload Intro Video */}
        <div className="space-y-2">
          <label className="text-[14.5px] font-medium text-[#374151]">
            Upload intro video
          </label>
          <div className="flex items-center justify-between border border-[#E5E7EB] rounded-[10px] px-4 py-3 bg-white">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="text-[#3B82F6] bg-[#EFF6FF] p-1.5 rounded-[6px]">
                <Upload size={18} strokeWidth={2} />
              </div>
              <span className="text-[14px] text-[#9CA3AF] truncate">
                {formData.introVideoFile ? formData.introVideoFile.name : "No file chosen"}
              </span>
            </div>
            <label className="cursor-pointer shrink-0 ml-3">
              <input
                ref={videoInputRef}
                type="file"
                accept="video/mp4"
                className="hidden"
                onChange={handleVideoChange}
              />
              <span
                onClick={() => videoInputRef.current?.click()}
                className="bg-[#EEF2FF] text-[#4F46E5] text-[13px] font-medium px-4 py-2 rounded-[6px] transition hover:bg-[#E0E7FF]"
              >
                Choose file
              </span>
            </label>
          </div>
          <p className="text-[12px] text-[#6B7280] mt-1">
            Recommended: MP4 file, max size: 250 mb
          </p>
        </div>

        {/* Education */}
        <div className="space-y-3">
          <label className="text-[14.5px] font-medium text-[#374151]">
            Education
          </label>
          <div className="border border-[#E5E7EB] rounded-[12px] p-5 space-y-4">
            {formData.education.map((edu: any) => (
              <div
                key={edu.id}
                draggable
                onDragStart={(e) => handleDragStart(e, edu.id)}
                onDragOver={(e) => handleDragOver(e, edu.id)}
                onDragEnd={handleDragEnd}
                className={`flex items-center gap-4 transition-all ${draggedId === edu.id ? "opacity-50" : "opacity-100"}`}
              >
                <div
                  className="text-gray-300 cursor-grab shrink-0 hover:text-gray-500 active:cursor-grabbing transition-colors"
                  title="Drag to reorder"
                >
                  <svg
                    width="12"
                    height="20"
                    viewBox="0 0 12 20"
                    fill="currentColor"
                  >
                    <path d="M4 6C4 7.10457 3.10457 8 2 8C0.89543 8 0 7.10457 0 6C0 4.89543 0.89543 4 2 4C3.10457 4 4 4.89543 4 6ZM4 14C4 15.1046 3.10457 16 2 16C0.89543 16 0 15.1046 0 14C0 12.8954 0.89543 12 2 12C3.10457 12 4 12.8954 4 14ZM12 6C12 7.10457 11.1046 8 10 8C8.89543 8 8 7.10457 8 6C8 4.89543 8.89543 4 10 4C11.1046 4 12 4.89543 12 6ZM12 14C12 15.1046 11.1046 16 10 16C8.89543 16 8 15.1046 8 14C8 12.8954 8.89543 12 10 12C11.1046 12 12 12.8954 12 14Z" />
                  </svg>
                </div>
                <div className="flex-1 flex justify-between items-center border border-[#E5E7EB] rounded-[8px] p-4 bg-white">
                  <div className="flex flex-col">
                    <span className="text-[15px] font-medium text-[#111111]">
                      {edu.school || "School Name"}
                    </span>
                    <span className="text-[13px] text-[#6B7280] mt-0.5">
                      {edu.degree || "Degree"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 ml-4">
                    <button
                      onClick={() => openEditEduModal(edu)}
                      className="text-[#3B82F6] hover:text-[#2563EB] transition-colors"
                    >
                      <Pencil size={18} strokeWidth={2} />
                    </button>
                    <button
                      onClick={() => handleRemoveEducation(edu.id)}
                      className="text-[#EF4444] hover:text-[#DC2626] transition-colors"
                    >
                      <Trash2 size={18} strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={openAddEduModal}
              className="bg-[#6B7280] hover:bg-[#4B5563] text-white text-[13px] font-medium px-4 py-2.5 rounded-[6px] transition mt-2 ml-7 cursor-pointer"
            >
              Add Education
            </button>
          </div>
        </div>

        {/* Availability */}
        <div className="space-y-3">
          <label className="text-[14.5px] font-medium text-[#374151]">
            Availability
          </label>
          <div className="border border-[#E5E7EB] rounded-[12px] p-5 sm:p-6 space-y-6">
            {/* Select day */}
            <div className="space-y-3">
              <label className="text-[13.5px] font-medium text-[#374151]">
                Select day
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                {daysOfWeek.map((day, i) => (
                  <div
                    key={i}
                    onClick={() => toggleDay(day)}
                    className="flex items-center gap-3 border border-[#E5E7EB] rounded-[8px] p-3 sm:px-4 sm:py-3.5 cursor-pointer bg-white transition hover:bg-[#F9FAFB]"
                  >
                    <div
                      className={`w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0 transition-colors border-[1.5px] ${
                        formData.availabilityDays.includes(day)
                          ? "bg-[#0E3128] border-[#0E3128]"
                          : "border-gray-300 bg-transparent"
                      }`}
                    ></div>
                    <span className="text-[14px] text-[#6B7280]">{day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* From / To Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-2">
              <div className="space-y-2">
                <label className="text-[13.5px] font-medium text-[#374151]">
                  From
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.startTime}
                    onChange={(e) =>
                      setFormData((prev: any) => ({
                        ...prev,
                        startTime: e.target.value,
                      }))
                    }
                    className="w-full bg-white border border-[#E5E7EB] text-[#6B7280] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14px]"
                  />
                  <Clock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700 w-[18px] h-[18px] pointer-events-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[13.5px] font-medium text-[#374151]">
                  To
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.endTime}
                    onChange={(e) =>
                      setFormData((prev: any) => ({
                        ...prev,
                        endTime: e.target.value,
                      }))
                    }
                    className="w-full bg-white border border-[#E5E7EB] text-[#6B7280] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14px]"
                  />
                  <Clock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700 w-[18px] h-[18px] pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Buttons Step 2 */}
        <div className="flex justify-between pt-6 border-t border-[#F3F4F6]">
          <button
            onClick={onPrev}
            disabled={isSubmitting}
            className="bg-white border border-[#E5E7EB] hover:bg-[#F9FAFB] text-[#111111] px-6 py-3 rounded-[8px] font-medium text-[14.5px] transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft size={18} /> Previous
          </button>
          <button
            onClick={onSubmit}
            disabled={isSubmitting}
            className="bg-[#0B2117] hover:bg-[#0A1A12] text-white px-8 py-3 rounded-[8px] font-medium text-[14.5px] transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Submitting..." : "Submit Application"} <ArrowRight size={18} />
          </button>
        </div>
      </div>

      {/* Education Modal */}
      {isEduModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-[16px] p-6 w-full max-w-[650px] shadow-lg">
            <div className="space-y-5">
              {/* Row 1 */}
              <div className="space-y-2">
                <label className="text-[14.5px] font-medium text-[#374151]">
                  School or university
                </label>
                <input
                  type="text"
                  value={eduForm.school}
                  onChange={(e) =>
                    setEduForm({ ...eduForm, school: e.target.value })
                  }
                  placeholder="National University of USA"
                  className="w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14.5px]"
                />
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-[14.5px] font-medium text-[#374151]">
                    Location (country)
                  </label>
                  <div className="relative">
                    <select
                      value={eduForm.country}
                      onChange={(e) =>
                        setEduForm({ ...eduForm, country: e.target.value })
                      }
                      className="w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] px-4 py-2.5 appearance-none focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14.5px]"
                    >
                      <option value="">Select country</option>
                      <option value="USA">USA</option>
                      <option value="UK">UK</option>
                      <option value="Canada">Canada</option>
                      <option value="Bangladesh">Bangladesh</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[14.5px] font-medium text-[#374151]">
                    City
                  </label>
                  <input
                    type="text"
                    value={eduForm.city}
                    onChange={(e) =>
                      setEduForm({ ...eduForm, city: e.target.value })
                    }
                    placeholder="Los Angeles"
                    className="w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14.5px]"
                  />
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-[14.5px] font-medium text-[#374151]">
                    Name of degree
                  </label>
                  <input
                    type="text"
                    value={eduForm.degree}
                    onChange={(e) =>
                      setEduForm({ ...eduForm, degree: e.target.value })
                    }
                    placeholder="Bachelor of philosophy"
                    className="w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14.5px]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[14.5px] font-medium text-[#374151]">
                    Passing Year
                  </label>
                  <input
                    type="text"
                    value={eduForm.passingYear}
                    onChange={(e) =>
                      setEduForm({ ...eduForm, passingYear: e.target.value })
                    }
                    placeholder="2022"
                    className="w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14.5px]"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setIsEduModalOpen(false)}
                  className="bg-white border border-[#9CA3AF] text-[#6B7280] px-8 py-2.5 rounded-[8px] font-medium text-[14.5px] transition hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdu}
                  className="bg-[#0E3128] text-white px-8 py-2.5 rounded-[8px] font-medium text-[14.5px] transition hover:bg-[#0A221C] cursor-pointer"
                >
                  {editingEduId ? "Save" : "Add"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StepTwoProfileInfo;
