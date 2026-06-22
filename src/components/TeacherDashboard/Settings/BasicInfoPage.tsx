// components/TeacherDashboard/Settings/BasicInfoPage.tsx

import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

interface BasicInfoData {
  name: string;
  email: string;
  teachingCategory: string;
  yearsOfExperience: string;
  bio: string;
  languages: string[];
  aboutYou: string;
  skills: string[];
  location?: string;
  country?: string;
  city?: string;
  rating?: number | null;
  reviews?: number;
  lessons?: number;
  price?: number;
  sessionDuration?: number;
}

interface BasicInfoPageProps {
  data: BasicInfoData;
  onUpdate: (data: BasicInfoData) => void;
}

const YEARS = Array.from({ length: 30 }, (_, i) => String(i + 1));
const LANG_OPTIONS = [
  "English",
  "Hindi",
  "Arabic",
  "French",
  "Spanish",
  "German",
  "Chinese",
  "Japanese",
  "Portuguese",
];

export default function BasicInfoPage({ data, onUpdate }: BasicInfoPageProps) {
  const navigate = useNavigate();
  const [form, setForm] = useState<BasicInfoData>(data);
  const [selectedLang, setSelectedLang] = useState("");
  const [newSkill, setNewSkill] = useState("");
  const aboutRef = useRef<HTMLDivElement>(null);

  const set = (key: keyof BasicInfoData, value: string | string[]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const addLanguage = () => {
    if (selectedLang && !form.languages.includes(selectedLang)) {
      set("languages", [...form.languages, selectedLang]);
      setSelectedLang("");
    }
  };

  const removeLanguage = (lang: string) => {
    set(
      "languages",
      form.languages.filter((l) => l !== lang),
    );
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !form.skills.includes(trimmed)) {
      set("skills", [...form.skills, trimmed]);
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    set(
      "skills",
      form.skills.filter((s) => s !== skill),
    );
  };

  const execFormat = (cmd: string, value?: string) => {
    document.execCommand(cmd, false, value);
    if (aboutRef.current) set("aboutYou", aboutRef.current.innerHTML);
  };

  const handleNext = () => {
    onUpdate({
      ...form,
      aboutYou: aboutRef.current?.innerHTML || form.aboutYou,
    });
    navigate("/teacher/settings/edit/profile-info");
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 max-w-3xl">
      <h2 className="text-[18px] md:text-[22px] font-bold text-gray-900 mb-6">
        Basic Information
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
            Name
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
          />
        </div>
        <div>
          <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
            Email
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
            Country
          </label>
          <input
            type="text"
            value={form.country || ""}
            onChange={(e) => set("country", e.target.value)}
            placeholder="e.g. United States"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
          />
        </div>
        <div>
          <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
            City
          </label>
          <input
            type="text"
            value={form.city || ""}
            onChange={(e) => set("city", e.target.value)}
            placeholder="e.g. Los Angeles"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
            Price per hour ($)
          </label>
          <input
            type="number"
            value={form.price || ""}
            onChange={(e) => set("price", e.target.value)}
            placeholder="e.g. 30"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
          />
        </div>
        <div>
          <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
            Session Duration (mins)
          </label>
          <input
            type="number"
            value={form.sessionDuration || ""}
            onChange={(e) => set("sessionDuration", e.target.value)}
            placeholder="e.g. 60"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div>
          <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
            Teaching category
          </label>
          <input
            type="text"
            value={form.teachingCategory}
            onChange={(e) => set("teachingCategory", e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
          />
        </div>
        <div>
          <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
            Years of experience
          </label>
          <div className="relative">
            <select
              value={form.yearsOfExperience}
              onChange={(e) => set("yearsOfExperience", e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 appearance-none bg-white transition-colors cursor-pointer"
            >
              {YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              ▾
            </span>
          </div>
        </div>
      </div>

      <div className="mb-5">
        <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
          Bio{" "}
          <span className="text-gray-400 font-normal">(max 30 character)</span>
        </label>
        <input
          type="text"
          value={form.bio}
          maxLength={80}
          onChange={(e) => set("bio", e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
        />
      </div>

      <div className="mb-5">
        <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
          Language Expert
        </label>
        <div className="border border-gray-200 rounded-xl p-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {form.languages.map((lang) => (
              <span
                key={lang}
                className="flex items-center gap-1.5 bg-gray-100 rounded-lg px-3 py-1.5 text-[12px] md:text-[13px] text-gray-700"
              >
                {lang}
                <button
                  onClick={() => removeLanguage(lang)}
                  className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <select
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 appearance-none bg-white transition-colors cursor-pointer"
              >
                <option value="">Select language</option>
                {LANG_OPTIONS.filter((l) => !form.languages.includes(l)).map(
                  (l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ),
                )}
              </select>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                ▾
              </span>
            </div>
            <button
              onClick={addLanguage}
              className="bg-gray-700 hover:bg-gray-600 text-white px-5 py-2.5 rounded-xl text-[13px] md:text-[14px] font-medium transition-colors flex items-center gap-1 cursor-pointer"
            >
              Add <span>+</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mb-5">
        <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
          About You
        </label>
        <div className="border border-gray-200 rounded-xl overflow-hidden">
          <div className="flex items-center gap-1 px-3 py-2 border-b border-gray-100 bg-gray-50">
            {[
              ["H1", () => execFormat("formatBlock", "h1")],
              ["H2", () => execFormat("formatBlock", "h2")],
              ["H3", () => execFormat("formatBlock", "h3")],
            ].map(([label, fn]) => (
              <button
                key={label as string}
                onMouseDown={(e) => {
                  e.preventDefault();
                  (fn as () => void)();
                }}
                className="px-2.5 py-1 text-[12px] md:text-[13px] font-bold text-gray-600 hover:bg-gray-200 rounded transition-colors cursor-pointer"
              >
                {label as string}
              </button>
            ))}
            <div className="w-px h-5 bg-gray-200 mx-1" />
            {[
              ["B", "bold", "font-bold"],
              ["I", "italic", "italic"],
              ["U", "underline", "underline"],
            ].map(([label, cmd, cls]) => (
              <button
                key={label as string}
                onMouseDown={(e) => {
                  e.preventDefault();
                  execFormat(cmd as string);
                }}
                className={`px-2.5 py-1 text-[12px] md:text-[13px] text-gray-600 hover:bg-gray-200 rounded transition-colors cursor-pointer ${cls}`}
              >
                {label as string}
              </button>
            ))}
            <div className="w-px h-5 bg-gray-200 mx-1" />
            <button
              onMouseDown={(e) => {
                e.preventDefault();
                execFormat("insertUnorderedList");
              }}
              className="px-2.5 py-1 text-[12px] md:text-[13px] text-gray-600 hover:bg-gray-200 rounded transition-colors cursor-pointer"
            >
              ≡
            </button>
            <button
              onMouseDown={(e) => {
                e.preventDefault();
                execFormat("insertOrderedList");
              }}
              className="px-2.5 py-1 text-[12px] md:text-[13px] text-gray-600 hover:bg-gray-200 rounded transition-colors cursor-pointer"
            >
              1≡
            </button>
          </div>
          <div
            ref={aboutRef}
            contentEditable
            suppressContentEditableWarning
            onInput={() => {
              if (aboutRef.current) set("aboutYou", aboutRef.current.innerHTML);
            }}
            className="min-h-[200px] px-4 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none leading-relaxed"
            dangerouslySetInnerHTML={{ __html: form.aboutYou }}
          />
        </div>
      </div>

      <div className="mb-8">
        <label className="block text-[12px] md:text-[14px] font-medium text-gray-700 mb-1.5">
          Teaching Skill
        </label>
        <div className="border border-gray-200 rounded-xl p-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {form.skills.map((skill) => (
              <span
                key={skill}
                className="flex items-center gap-1.5 bg-green-50 border border-green-100 rounded-lg px-3 py-1.5 text-[12px] md:text-[13px] text-gray-700"
              >
                <span className="text-green-500">✓</span>
                {skill}
                <button
                  onClick={() => removeSkill(skill)}
                  className="text-gray-400 hover:text-gray-600 transition-colors ml-1 cursor-pointer"
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addSkill()}
              placeholder="Type and submit from here"
              className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
            />
            <button
              onClick={addSkill}
              className="bg-gray-700 hover:bg-gray-600 text-white px-5 py-2.5 rounded-xl text-[13px] md:text-[14px] font-medium transition-colors flex items-center gap-1 cursor-pointer"
            >
              Add <span>+</span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleNext}
          className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-xl text-[13px] md:text-[14px] font-semibold transition-colors flex items-center gap-2 cursor-pointer"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
