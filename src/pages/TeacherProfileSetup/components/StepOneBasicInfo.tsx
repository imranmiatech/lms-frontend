import { useState, useRef, useEffect } from "react";
import { ArrowRight, ChevronDown, CheckCircle2, X } from "lucide-react";

interface StepOneBasicInfoProps {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  onNext: () => void;
}

const StepOneBasicInfo = ({ formData, setFormData, onNext }: StepOneBasicInfoProps) => {
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [skillInput, setSkillInput] = useState("");

  const editorRef = useRef<HTMLDivElement>(null);
  const ABOUT_PLACEHOLDER = `Hi! I'm David, a full-stack developer with over 10 years of experience in the tech industry. I've worked at companies like Google and Microsoft, and I'm passionate about teaching others to code. I specialize in JavaScript, React, Node.js, and Python. My teaching style is hands-on and project-based - we'll build real applications together while learning fundamental concepts. Whether you're a complete beginner or looking to level up your skills, I'll create a personalized learning plan tailored to your goals and pace.`;

  useEffect(() => {
    if (editorRef.current) {
      if (formData.aboutMe) {
        editorRef.current.innerHTML = formData.aboutMe;
      } else {
        editorRef.current.innerHTML = `
          <p style="color:#6B7280;font-size:14.5px;line-height:1.7;">${ABOUT_PLACEHOLDER}</p>
          <ul style="list-style:disc;padding-left:1.25rem;margin-top:1rem;color:#6B7280;font-size:14.5px;line-height:1.7;">
            <li>Project-based learning with real-world applications</li>
            <li>Step-by-step explanations with visual diagrams</li>
            <li>Code reviews and best practices feedback</li>
          </ul>
        `;
      }
    }
  }, []);

  const execCmd = (command: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
  };

  const applyHeading = (tag: "h1" | "h2" | "h3") => {
    editorRef.current?.focus();
    document.execCommand("formatBlock", false, tag);
  };

  const addLanguage = () => {
    if (!selectedLanguage || selectedLanguage === "Select language") return;
    if (!formData.languages.includes(selectedLanguage)) {
      setFormData((prev: any) => ({
        ...prev,
        languages: [...prev.languages, selectedLanguage],
      }));
    }
    setSelectedLanguage("Select language");
  };

  const removeLanguage = (langToRemove: string) => {
    setFormData((prev: any) => ({
      ...prev,
      languages: prev.languages.filter((l: string) => l !== langToRemove),
    }));
  };

  const addSkill = () => {
    if (!skillInput.trim()) return;
    if (!formData.teachingSkills.includes(skillInput.trim())) {
      setFormData((prev: any) => ({
        ...prev,
        teachingSkills: [...prev.teachingSkills, skillInput.trim()],
      }));
    }
    setSkillInput("");
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData((prev: any) => ({
      ...prev,
      teachingSkills: prev.teachingSkills.filter((s: string) => s !== skillToRemove),
    }));
  };

  const handleNextClick = () => {
    const editorHtml = editorRef.current?.innerHTML || "";
    setFormData((prev: any) => ({
      ...prev,
      aboutMe: editorHtml,
    }));
    onNext();
  };

  return (
    <>
      <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#111111] mb-8">
        Basic Information
      </h2>

      <div className="space-y-6 sm:space-y-8">
        {/* Row 1: Name & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[14.5px] font-medium text-[#374151]">
              Name
            </label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) =>
                setFormData((prev: any) => ({ ...prev, fullName: e.target.value }))
              }
              placeholder="Istiak Turjo"
              className="w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14.5px]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[14.5px] font-medium text-[#374151]">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData((prev: any) => ({ ...prev, email: e.target.value }))
              }
              placeholder="email@gmail.com"
              className="w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14.5px]"
            />
          </div>
        </div>

        {/* Row 2: Teaching Category & Experience */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[14.5px] font-medium text-[#374151]">
              Teaching category
            </label>
            <input
              type="text"
              value={formData.teachingCategory}
              onChange={(e) =>
                setFormData((prev: any) => ({
                  ...prev,
                  teachingCategory: e.target.value,
                }))
              }
              placeholder="Programming"
              className="w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14.5px]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[14.5px] font-medium text-[#374151]">
              Years of experience
            </label>
            <div className="relative">
              <select
                value={formData.yearOfExperience}
                onChange={(e) =>
                  setFormData((prev: any) => ({
                    ...prev,
                    yearOfExperience: Number(e.target.value),
                  }))
                }
                className="w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14.5px] cursor-pointer"
              >
                <option value={8}>8</option>
                <option value={5}>5</option>
                <option value={3}>3</option>
                <option value={2}>2</option>
                <option value={1}>1</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Row 3: Bio & Price */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[14.5px] font-medium text-[#374151]">
              Bio{" "}
              <span className="text-[#9CA3AF] font-normal text-[12px] ml-1">
                (max 60 character)
              </span>
            </label>
            <input
              type="text"
              value={formData.bio}
              onChange={(e) =>
                setFormData((prev: any) => ({ ...prev, bio: e.target.value }))
              }
              placeholder="Senior Software Engineer"
              className="w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14.5px]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[14.5px] font-medium text-[#374151]">
              Price per Hours
            </label>
            <div className="relative flex items-center">
              <div className="absolute left-4 text-[#374151] font-medium text-[15px]">
                $
              </div>
              <input
                type="number"
                value={formData.pricePerHour}
                onChange={(e) =>
                  setFormData((prev: any) => ({
                    ...prev,
                    pricePerHour: Number(e.target.value),
                  }))
                }
                className="w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] pl-8 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14.5px] appearance-none"
              />
              <div className="absolute right-4 flex flex-col pointer-events-none">
                <svg
                  width="10"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="mb-0.5"
                >
                  <path d="M5 0L10 6H0L5 0Z" fill="#374151" />
                </svg>
                <svg
                  width="10"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M5 6L0 0H10L5 6Z" fill="#374151" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Row 4: Country & City */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[14.5px] font-medium text-[#374151]">
              Country
            </label>
            <div className="relative">
              <select
                value={formData.country}
                onChange={(e) =>
                  setFormData((prev: any) => ({ ...prev, country: e.target.value }))
                }
                className="w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14.5px] cursor-pointer"
              >
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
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
              value={formData.city}
              onChange={(e) =>
                setFormData((prev: any) => ({ ...prev, city: e.target.value }))
              }
              placeholder="New York"
              className="w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14.5px]"
            />
          </div>
        </div>

        {/* Language Expert */}
        <div className="space-y-3">
          <label className="text-[15px] font-medium text-[#111111]">
            Language Expert
          </label>
          <div className="border border-[#E5E7EB] rounded-[12px] p-5">
            <div className="flex flex-wrap gap-2 mb-4">
              {formData.languages.map((lang: string, index: number) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-[#F3F4F6] px-3 py-1.5 rounded-[6px] text-[13.5px] text-[#374151]"
                >
                  {lang}
                  <button
                    onClick={() => removeLanguage(lang)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-[400px]">
              <div className="relative flex-1 w-full">
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="w-full bg-white border border-[#E5E7EB] text-[#6B7280] rounded-[8px] px-4 py-2.5 appearance-none focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14px] cursor-pointer"
                >
                  <option value="">Select language</option>
                  <option value="English">English</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="German">German</option>
                  <option value="Bengali">Bengali</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none" />
              </div>
              <button
                onClick={addLanguage}
                className="w-full sm:w-auto bg-[#D1D5DB] text-[#374151] px-5 py-2.5 rounded-[8px] text-[14px] font-medium hover:bg-gray-400 transition-colors cursor-pointer"
              >
                Add +
              </button>
            </div>
          </div>
        </div>

        {/* About You (Rich Text Editor) */}
        <div className="space-y-3">
          <label className="text-[15px] font-medium text-[#111111]">
            About You
          </label>
          <div className="border border-[#E5E7EB] rounded-[12px] overflow-hidden focus-within:ring-2 focus-within:ring-[#0B2117]/20 transition-all">
            {/* Toolbar */}
            <div className="bg-[#F3F4F6] border-b border-[#E5E7EB] px-4 py-2 flex items-center gap-4 text-[#4B5563] flex-wrap">
              <div className="flex gap-3 text-[13px] font-bold">
                <button
                  onClick={() => applyHeading("h1")}
                  className="hover:text-black"
                >
                  H1
                </button>
                <button
                  onClick={() => applyHeading("h2")}
                  className="hover:text-black"
                >
                  H2
                </button>
                <button
                  onClick={() => applyHeading("h3")}
                  className="hover:text-black"
                >
                  H3
                </button>
              </div>
              <div className="w-[1px] h-5 bg-gray-300"></div>
              <div className="flex gap-3 text-[14px]">
                <button
                  onClick={() => execCmd("bold")}
                  className="font-bold hover:text-black"
                >
                  B
                </button>
                <button
                  onClick={() => execCmd("italic")}
                  className="italic hover:text-black font-serif"
                >
                  I
                </button>
                <button
                  onClick={() => execCmd("underline")}
                  className="underline hover:text-black"
                >
                  U
                </button>
              </div>
              <div className="w-[1px] h-5 bg-gray-300"></div>
              <div className="flex gap-3">
                <button
                  onClick={() => execCmd("insertUnorderedList")}
                  className="hover:text-black"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="8" y1="6" x2="21" y2="6"></line>
                    <line x1="8" y1="12" x2="21" y2="12"></line>
                    <line x1="8" y1="18" x2="21" y2="18"></line>
                    <line x1="3" y1="6" x2="3.01" y2="6"></line>
                    <line x1="3" y1="12" x2="3.01" y2="12"></line>
                    <line x1="3" y1="18" x2="3.01" y2="18"></line>
                  </svg>
                </button>
                <button
                  onClick={() => execCmd("insertOrderedList")}
                  className="hover:text-black"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="8" y1="6" x2="21" y2="6"></line>
                    <line x1="8" y1="12" x2="21" y2="12"></line>
                    <line x1="8" y1="18" x2="21" y2="18"></line>
                    <line x1="3" y1="6" x2="3.01" y2="6"></line>
                    <line x1="3" y1="12" x2="3.01" y2="12"></line>
                    <line x1="3" y1="18" x2="3.01" y2="18"></line>
                  </svg>
                </button>
              </div>
            </div>
            {/* Editor Area */}
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              className="p-5 bg-white min-h-[200px] text-[#6B7280] text-[14.5px] leading-relaxed focus:outline-none"
            ></div>
          </div>
        </div>

        {/* Teaching Skill */}
        <div className="space-y-3">
          <label className="text-[15px] font-medium text-[#111111]">
            Teaching Skill
          </label>
          <div className="border border-[#E5E7EB] rounded-[12px] p-5">
            <div className="flex flex-wrap gap-3 mb-5">
              {formData.teachingSkills.map((skill: string, index: number) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-[#E9F0EC] px-3 py-2 rounded-[6px] text-[13.5px] text-[#111111]"
                >
                  <CheckCircle2
                    size={16}
                    className="text-[#F59E0B]"
                    strokeWidth={2.5}
                  />
                  {skill}
                  <button
                    onClick={() => removeSkill(skill)}
                    className="text-gray-400 hover:text-gray-700 ml-1"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-[500px]">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addSkill()}
                placeholder="Type and submit from here"
                className="flex-1 w-full bg-white border border-[#E5E7EB] text-[#111111] rounded-[8px] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 text-[14px] placeholder:text-gray-400"
              />
              <button
                onClick={addSkill}
                className="w-full sm:w-auto bg-[#D1D5DB] text-[#374151] px-5 py-2.5 rounded-[8px] text-[14px] font-medium hover:bg-gray-400 transition-colors shrink-0 cursor-pointer"
              >
                Add +
              </button>
            </div>
          </div>
        </div>

        {/* Next Button */}
        <div className="flex justify-end pt-4">
          <button
            onClick={handleNextClick}
            className="bg-[#0B2117] hover:bg-[#0A1A12] text-white px-8 py-3 rounded-[8px] font-medium text-[15px] transition-colors flex items-center gap-2 cursor-pointer"
          >
            Next <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </>
  );
};

export default StepOneBasicInfo;
