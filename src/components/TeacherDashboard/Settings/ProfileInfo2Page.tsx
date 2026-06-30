// components/TeacherDashboard/Settings/ProfileInfo2Page.tsx

import React, { useState } from "react";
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
  availability: { days: string[]; from: string; to: string };
}

interface ProfileInfo2PageProps {
  data: ProfileInfoData;
  onSave: (data: ProfileInfoData) => Promise<void>;
}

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

export default function ProfileInfo2Page({
  data,
  onSave,
}: ProfileInfo2PageProps) {
  const navigate = useNavigate();
  const [form, setForm] = useState<ProfileInfoData>(data);
  const [editEduId, setEditEduId] = useState<string | null>(null);
  const [eduForm, setEduForm] = useState({
    school: "",
    country: "USA",
    city: "",
    degree: "",
    passingYear: "",
  });
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const photoInputRef = React.useRef<HTMLInputElement>(null);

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

  const saveEducation = () => {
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
  };

  const handleCancel = () => {
    setEditEduId(null);
    setEduForm({
      school: "",
      country: "USA",
      city: "",
      degree: "",
      passingYear: "",
    });
  };

  const handleSave = async () => {
    try {
      await onSave(form);
      setShowSuccessPopup(true);
      setTimeout(() => {
        setShowSuccessPopup(false);
        navigate("/teacher/settings");
      }, 2000);
    } catch (error) {
      console.error("Failed to save profile updates:", error);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 max-w-3xl">
      {showSuccessPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20">
          <div className="bg-white rounded-2xl shadow-xl px-8 py-7 flex flex-col items-center gap-3 min-w-60">
            <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center">
              <svg
                className="w-7 h-7 text-green-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <p className="text-[16px] font-bold text-gray-900">
              Saved Successfully!
            </p>
            <p className="text-[13px] text-gray-400 text-center">
              Your profile has been updated.
            </p>
          </div>
        </div>
      )}

      <h2 className="text-[18px] md:text-[22px] font-bold text-gray-900 mb-6">
        Profile Information
      </h2>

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
            className="px-4 py-2 rounded-lg bg-gray-600 text-white text-[12px] md:text-[13px] font-medium hover:bg-gray-500 transition-colors cursor-pointer"
          >
            Change Photo
          </button>
          <p className="text-[11px] md:text-[12px] text-gray-400 mt-1.5">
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
        <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-2">
          Upload intro video
        </label>
        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
          <div className="flex items-center gap-3 flex-1 px-4 py-3">
            <span className="text-gray-400 text-[18px]">⬆</span>
            <span className="text-[12px] md:text-[14px] text-gray-400">
              {form.introVideoFile
                ? form.introVideoFile.name
                : "No file chosen"}
            </span>
          </div>
          <label className="cursor-pointer px-4 py-3 bg-gray-100 hover:bg-gray-200 text-[12px] md:text-[13px] font-medium text-gray-700 transition-colors border-l border-gray-200">
            Choose file
            <input type="file" accept="video/mp4" onChange={handleVideoChange} className="hidden" />
          </label>
        </div>
        <p className="text-[11px] md:text-[12px] text-gray-400 mt-1.5">
          Recommended: MP4 file, max size: 250 mb
        </p>
      </div>

      <div className="mb-6">
        <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-2">
          Education
        </label>

        {form.education.length > 0 && (
          <div className="border border-gray-200 rounded-xl overflow-hidden mb-3">
            <div className="divide-y divide-gray-100">
              {form.education.map((edu) => (
                <div key={edu.id} className="flex items-center gap-3 px-4 py-3">
                  <span className="text-gray-300 cursor-grab select-none">
                    ⠿
                  </span>
                  <div className="flex-1 bg-white border border-gray-100 rounded-xl px-4 py-3">
                    <p className="text-[13px] md:text-[14px] font-semibold text-gray-800">
                      {edu.school}
                    </p>
                    <p className="text-[12px] md:text-[13px] text-gray-500">
                      {edu.degree}
                    </p>
                  </div>
                  <button
                    onClick={() => editEducation(edu)}
                    className="text-blue-400 hover:text-blue-600 transition-colors text-[16px] cursor-pointer"
                  >
                    ✏
                  </button>
                  <button
                    onClick={() => deleteEducation(edu.id)}
                    className="text-red-400 hover:text-red-600 transition-colors text-[16px] cursor-pointer"
                  >
                    🗑
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="border border-gray-200 rounded-xl p-5 bg-white">
          <div className="mb-4">
            <label className="block text-[12px] md:text-[13px] font-medium text-gray-700 mb-1.5">
              School or university
            </label>
            <input
              type="text"
              value={eduForm.school}
              onChange={(e) =>
                setEduForm((p) => ({ ...p, school: e.target.value }))
              }
              placeholder="Enter school or university name"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 bg-white transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-[12px] md:text-[13px] font-medium text-gray-700 mb-1.5">
                Location (country)
              </label>
              <div className="relative">
                <select
                  value={eduForm.country}
                  onChange={(e) =>
                    setEduForm((p) => ({ ...p, country: e.target.value }))
                  }
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 appearance-none bg-white cursor-pointer transition-colors"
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
              <label className="block text-[12px] md:text-[13px] font-medium text-gray-700 mb-1.5">
                City
              </label>
              <input
                type="text"
                value={eduForm.city}
                onChange={(e) =>
                  setEduForm((p) => ({ ...p, city: e.target.value }))
                }
                placeholder="Enter city"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 bg-white transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-5">
            <div>
              <label className="block text-[12px] md:text-[13px] font-medium text-gray-700 mb-1.5">
                Name of degree
              </label>
              <input
                type="text"
                value={eduForm.degree}
                onChange={(e) =>
                  setEduForm((p) => ({ ...p, degree: e.target.value }))
                }
                placeholder="e.g. Bachelor of Science"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 bg-white transition-colors"
              />
            </div>
            <div>
              <label className="block text-[12px] md:text-[13px] font-medium text-gray-700 mb-1.5">
                Passing Year
              </label>
              <input
                type="text"
                value={eduForm.passingYear}
                onChange={(e) =>
                  setEduForm((p) => ({ ...p, passingYear: e.target.value }))
                }
                placeholder="e.g. 2022"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 bg-white transition-colors"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleCancel}
              className="px-6 py-2.5 border border-gray-200 rounded-xl text-[13px] md:text-[14px] font-medium text-gray-700 hover:bg-gray-100 transition-colors bg-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={saveEducation}
              className="px-6 py-2.5 bg-gray-800 text-white rounded-xl text-[13px] md:text-[14px] font-medium hover:bg-gray-700 transition-colors cursor-pointer"
            >
              {editEduId ? "Update" : "Add"}
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => navigate("/teacher/settings/edit/profile-info")}
          className="border border-gray-200 text-gray-700 px-7 py-3 rounded-xl text-[13px] md:text-[14px] font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2 cursor-pointer"
        >
          ← Previous
        </button>
        <button
          onClick={handleSave}
          className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-xl text-[13px] md:text-[14px] font-semibold transition-colors cursor-pointer"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
