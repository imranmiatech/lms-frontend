import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Education {
  id: string;
  school: string;
  degree: string;
  country: string;
  city: string;
  passingYear: string;
}

// ✅ Matches ProfileInfoData in SettingsPage exactly
interface ProfileInfoData {
  photoUrl: string;
  introVideoFile: File | null;
  education: Education[];
  availability: { days: string[]; from: string; to: string };
}

interface ProfileInfo2PageProps {
  data: ProfileInfoData;
  onSave: (data: ProfileInfoData) => void;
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
  const [showEduForm, setShowEduForm] = useState(false);
  const [editEduId, setEditEduId] = useState<string | null>(null);
  const [eduForm, setEduForm] = useState({
    school: "Nation University of USA",
    country: "USA",
    city: "Log angels",
    degree: "Bachelor of philosophy",
    passingYear: "2022",
  });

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
    setShowEduForm(false);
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
    setShowEduForm(true);
  };

  const handleSave = () => {
    onSave(form);
    navigate("/teacher/settings");
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 max-w-3xl">
      <h2 className="text-[22px] font-bold text-gray-900 mb-6">
        Profile Information
      </h2>

      {/* Photo */}
      <div className="flex items-center gap-4 mb-6">
        <img
          src={form.photoUrl || "https://i.pravatar.cc/80?img=60"}
          alt="Profile"
          className="w-20 h-20 rounded-xl object-cover"
        />
        <div>
          <button className="px-4 py-2 rounded-lg bg-gray-600 text-white text-[13px] font-medium hover:bg-gray-500 transition-colors">
            Change Photo
          </button>
          <p className="text-[12px] text-gray-400 mt-1.5">
            JPG, PNG or GIF. Max size 2MB.
          </p>
        </div>
      </div>

      <div className="border-t border-gray-100 mb-6" />

      {/* Upload Intro Video */}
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
            <input type="file" accept="video/mp4" className="hidden" />
          </label>
        </div>
        <p className="text-[12px] text-gray-400 mt-1.5">
          Recommended: MP4 file, max size: 250 mb
        </p>
      </div>

      {/* Education List */}
      <div className="mb-6">
        <label className="block text-[14px] font-medium text-gray-700 mb-2">
          Education
        </label>
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="divide-y divide-gray-100">
            {form.education.map((edu) => (
              <div key={edu.id} className="flex items-center gap-3 px-4 py-3">
                <span className="text-gray-300 cursor-grab select-none">⠿</span>
                <div className="flex-1 bg-white border border-gray-100 rounded-xl px-4 py-3">
                  <p className="text-[14px] font-semibold text-gray-800">
                    {edu.school}
                  </p>
                  <p className="text-[13px] text-gray-500">{edu.degree}</p>
                </div>
                <button
                  onClick={() => editEducation(edu)}
                  className="text-blue-400 hover:text-blue-600 transition-colors text-[16px]"
                >
                  ✏
                </button>
                <button
                  onClick={() => deleteEducation(edu.id)}
                  className="text-red-400 hover:text-red-600 transition-colors text-[16px]"
                >
                  🗑
                </button>
              </div>
            ))}
          </div>

          {/* Inline Add Education Form */}
          {showEduForm && (
            <div className="border-t border-gray-100 p-5 bg-gray-50/50">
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
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-gray-400 bg-white"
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
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-gray-400 appearance-none bg-white"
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
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-gray-400 bg-white"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-5">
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
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-gray-400 bg-white"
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
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-gray-400 bg-white"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowEduForm(false);
                    setEditEduId(null);
                  }}
                  className="px-6 py-2.5 border border-gray-200 rounded-xl text-[14px] font-medium text-gray-700 hover:bg-gray-100 transition-colors bg-white"
                >
                  Cancel
                </button>
                <button
                  onClick={saveEducation}
                  className="px-6 py-2.5 bg-gray-800 text-white rounded-xl text-[14px] font-medium hover:bg-gray-700 transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
          )}

          {!showEduForm && (
            <div className="px-4 py-4 border-t border-gray-100">
              <button
                onClick={() => {
                  setShowEduForm(true);
                  setEditEduId(null);
                  setEduForm({
                    school: "",
                    country: "USA",
                    city: "",
                    degree: "",
                    passingYear: "",
                  });
                }}
                className="px-5 py-2.5 bg-gray-700 hover:bg-gray-600 text-white text-[13px] font-medium rounded-xl transition-colors"
              >
                Add Education
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between">
        <button
          onClick={() => navigate("/teacher/settings/edit/profile-info")}
          className="border border-gray-200 text-gray-700 px-7 py-3 rounded-xl text-[14px] font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2"
        >
          ← Previous
        </button>
        <button
          onClick={handleSave}
          className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-xl text-[14px] font-semibold transition-colors"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}
