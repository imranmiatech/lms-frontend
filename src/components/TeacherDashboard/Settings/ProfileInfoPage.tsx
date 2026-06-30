// components/TeacherDashboard/Settings/ProfileInfoPage.tsx

import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { UserCircle } from "lucide-react";

interface Education {
  id: string;
  school: string;
  degree: string;
  country: string;
  city: string;
  passingYear: string;
}

interface ProfileInfoData {
  photoUrl: string;
  avatarFile: File | null;
  introVideoFile: File | null;
  education: Education[];
  availability: {
    days: string[];
    from: string;
    to: string;
  };
}

interface ProfileInfoPageProps {
  data: ProfileInfoData;
  onUpdate: (data: ProfileInfoData) => void;
}

const ALL_DAYS = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];
const COUNTRIES = [
  "USA",
  "UK",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "India",
  "UAE",
];

export default function ProfileInfoPage({
  data,
  onUpdate,
}: ProfileInfoPageProps) {
  const navigate = useNavigate();
  const [form, setForm] = useState<ProfileInfoData>(data);
  const [showAddEdu, setShowAddEdu] = useState(false);
  const [editEduId, setEditEduId] = useState<string | null>(null);
  const [eduForm, setEduForm] = useState({
    school: "",
    country: "USA",
    city: "",
    degree: "",
    passingYear: "",
  });
  const photoInputRef = useRef<HTMLInputElement>(null);

  const toggleDay = (day: string) => {
    const days = form.availability.days.includes(day)
      ? form.availability.days.filter((d) => d !== day)
      : [...form.availability.days, day];
    setForm((prev) => ({
      ...prev,
      availability: { ...prev.availability, days },
    }));
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setForm((prev) => ({ ...prev, photoUrl: url, avatarFile: file }));
    }
  };

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setForm((prev) => ({ ...prev, introVideoFile: file }));
  };

  const addEducation = () => {
    if (!eduForm.school || !eduForm.degree) return;
    if (editEduId) {
      setForm((prev) => ({
        ...prev,
        education: prev.education.map((e) =>
          e.id === editEduId ? { ...eduForm, id: editEduId } : e,
        ),
      }));
      setEditEduId(null);
    } else {
      setForm((prev) => ({
        ...prev,
        education: [
          ...prev.education,
          { ...eduForm, id: Date.now().toString() },
        ],
      }));
    }
    setEduForm({
      school: "",
      country: "USA",
      city: "",
      degree: "",
      passingYear: "",
    });
    setShowAddEdu(false);
  };

  const deleteEducation = (id: string) => {
    setForm((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  };

  const editEducation = (edu: Education) => {
    setEduForm({
      school: edu.school,
      country: edu.country,
      city: edu.city,
      degree: edu.degree,
      passingYear: edu.passingYear,
    });
    setEditEduId(edu.id);
    setShowAddEdu(true);
  };

  const handleNext = () => {
    onUpdate(form);
    navigate("/teacher/settings/edit/profile-info-2");
  };

  const DAYS_LEFT = ALL_DAYS.slice(0, 4);
  const DAYS_RIGHT = ALL_DAYS.slice(4);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 max-w-3xl">
      <h2 className="text-[22px] font-bold text-gray-900 mb-6">
        Profile Information
      </h2>

      {/* Photo Upload */}
      <div className="flex items-center gap-4 mb-6">
        {form.photoUrl ? (
          <img
            src={form.photoUrl}
            alt="Profile"
            className="w-20 h-20 rounded-xl object-cover"
          />
        ) : (
          <div className="w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
            <UserCircle size={40} strokeWidth={1.5} />
          </div>
        )}
        <div>
          <button
            onClick={() => photoInputRef.current?.click()}
            className="px-4 cursor-pointer py-2 rounded-lg bg-gray-600 text-white text-[13px] font-medium hover:bg-gray-500 transition-colors"
          >
            Change Photo
          </button>
          <p className="text-[12px] text-gray-400 mt-1.5">
            JPG, PNG or GIF. Max size 2MB.
          </p>
          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />
        </div>
      </div>

      <div className="border-t border-gray-100 mb-6" />

      <div className="mb-6">
        <label className="block text-[14px] font-medium text-gray-700 mb-2">
          Upload intro video
        </label>
        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
          <div className="flex items-center gap-3 flex-1 px-4 py-3">
            <span className="text-gray-400 text-[18px]">⬆</span>
            <span className="text-[14px] text-gray-400">
              {form.introVideoFile
                ? form.introVideoFile.name
                : "No file chosen"}
            </span>
          </div>
          <label className="cursor-pointer px-4 py-3 bg-gray-100 hover:bg-gray-200 text-[13px] font-medium text-gray-700 transition-colors border-l border-gray-200">
            Choose file
            <input
              type="file"
              accept="video/mp4"
              onChange={handleVideoChange}
              className="hidden"
            />
          </label>
        </div>
        <p className="text-[12px] text-gray-400 mt-1.5">
          Recommended: MP4 file, max size: 250 mb
        </p>
      </div>

      <div className="mb-6">
        <label className="block text-[14px] font-medium text-gray-700 mb-2">
          Education
        </label>
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="divide-y divide-gray-100">
            {form.education.map((edu) => (
              <div key={edu.id} className="flex items-center gap-3 px-4 py-3">
                <span className="text-gray-300 cursor-grab">⠿</span>
                <div className="flex-1 bg-white border border-gray-100 rounded-xl px-4 py-3">
                  <p className="text-[14px] font-semibold text-gray-800">
                    {edu.school}
                  </p>
                  <p className="text-[13px] text-gray-500">{edu.degree}</p>
                </div>
                <button
                  onClick={() => editEducation(edu)}
                  className="text-blue-400 hover:text-blue-600 transition-colors"
                >
                  ✏
                </button>
                <button
                  onClick={() => deleteEducation(edu.id)}
                  className="text-red-400 hover:text-red-600 transition-colors"
                >
                  🗑
                </button>
              </div>
            ))}
          </div>
          <div className="px-4 py-4 border-t border-gray-100">
            <button
              onClick={() => {
                setShowAddEdu(true);
                setEditEduId(null);
                setEduForm({
                  school: "",
                  country: "USA",
                  city: "",
                  degree: "",
                  passingYear: "",
                });
              }}
              className="px-5 py-2.5 cursor-pointer bg-gray-700 hover:bg-gray-600 text-white text-[13px] font-medium rounded-xl transition-colors"
            >
              Add Education
            </button>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <label className="block text-[14px] font-medium text-gray-700 mb-2">
          Availability
        </label>
        <div className="border border-gray-200 rounded-xl p-4">
          <p className="text-[13px] font-medium text-gray-600 mb-3">
            Select day
          </p>
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="space-y-2">
              {DAYS_LEFT.map((day) => (
                <button
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border text-[14px] font-medium transition-colors ${
                    form.availability.days.includes(day)
                      ? "border-gray-800 bg-white"
                      : "border-gray-200 bg-white text-gray-500"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${form.availability.days.includes(day) ? "border-gray-800 bg-gray-800" : "border-gray-300"}`}
                  >
                    {form.availability.days.includes(day) && (
                      <span className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </span>
                  {day}
                </button>
              ))}
            </div>
            <div className="space-y-2">
              {DAYS_RIGHT.map((day) => (
                <button
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border text-[14px] font-medium transition-colors ${
                    form.availability.days.includes(day)
                      ? "border-gray-800 bg-white"
                      : "border-gray-200 bg-white text-gray-500"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${form.availability.days.includes(day) ? "border-gray-800 bg-gray-800" : "border-gray-300"}`}
                  >
                    {form.availability.days.includes(day) && (
                      <span className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </span>
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-medium text-gray-600 mb-1.5">
                From
              </label>
              <div className="relative">
                <input
                  type="time"
                  value={form.availability.from}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      availability: {
                        ...prev.availability,
                        from: e.target.value,
                      },
                    }))
                  }
                  className="w-full border-b border-gray-200 py-2.5 text-[14px] text-gray-700 outline-none pr-8"
                />
              </div>
            </div>
            <div>
              <label className="block text-[13px] font-medium text-gray-600 mb-1.5">
                To
              </label>
              <div className="relative">
                <input
                  type="time"
                  value={form.availability.to}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      availability: {
                        ...prev.availability,
                        to: e.target.value,
                      },
                    }))
                  }
                  className="w-full border-b border-gray-200 py-2.5 text-[14px] text-gray-700 outline-none pr-8"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => navigate("/teacher/settings/edit/basic-info")}
          className="border cursor-pointer border-gray-200 text-gray-700 px-7 py-3 rounded-xl text-[14px] font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          ← Previous
        </button>
        <button
          onClick={handleNext}
          className="bg-gray-800 cursor-pointer hover:bg-gray-700 text-white px-8 py-3 rounded-xl text-[14px] font-semibold transition-colors flex items-center gap-2"
        >
          Next →
        </button>
      </div>

      {showAddEdu && (
        <div className="fixed inset-0 bg-black/20 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 w-full max-w-xl">
            <h3 className="text-[16px] font-bold text-gray-900 mb-5">
              {editEduId ? "Edit Education" : "Add Education"}
            </h3>
            <div className="mb-4">
              <label className="block text-[13px] font-medium text-gray-700 mb-1.5">
                School or university
              </label>
              <input
                type="text"
                value={eduForm.school}
                onChange={(e) =>
                  setEduForm((p) => ({ ...p, school: e.target.value }))
                }
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] outline-none focus:border-gray-400"
              />
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-[13px] font-medium text-gray-700 mb-1.5">
                  Location (country)
                </label>
                <div className="relative">
                  <select
                    value={eduForm.country}
                    onChange={(e) =>
                      setEduForm((p) => ({ ...p, country: e.target.value }))
                    }
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] outline-none focus:border-gray-400 appearance-none bg-white"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    ▾
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-[13px] font-medium text-gray-700 mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  value={eduForm.city}
                  onChange={(e) =>
                    setEduForm((p) => ({ ...p, city: e.target.value }))
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] outline-none focus:border-gray-400"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-[13px] font-medium text-gray-700 mb-1.5">
                  Name of degree
                </label>
                <input
                  type="text"
                  value={eduForm.degree}
                  onChange={(e) =>
                    setEduForm((p) => ({ ...p, degree: e.target.value }))
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] outline-none focus:border-gray-400"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-gray-700 mb-1.5">
                  Passing Year
                </label>
                <input
                  type="text"
                  value={eduForm.passingYear}
                  onChange={(e) =>
                    setEduForm((p) => ({ ...p, passingYear: e.target.value }))
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] outline-none focus:border-gray-400"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowAddEdu(false);
                  setEditEduId(null);
                }}
                className="px-6 py-2.5 border border-gray-200 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={addEducation}
                className="px-6 py-2.5 bg-gray-800 text-white rounded-xl text-[14px] font-medium hover:bg-gray-700 transition-colors"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
