// BasicInfoForm.tsx
import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../../redux/hooks/redux-hook";
import { updateBasicInfo } from "../../../../redux/features/TeacherDashApi/Createcourse/courseFormSlice";
import StepNavButtons from "./StepNavButtons";
import type { RootState } from "@/redux/store";

const DEFAULT_BENEFITS = [
  "8 live sessions per week",
  "Certificate of completion",
  "Private Discord community",
];

const DEFAULT_TOPICS = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

const BULLET_HINTS = [
  "A clear, foundational overview of what the course covers",
  "Who it's designed for and what you'll learn",
  "Key outcomes and takeaways by the end",
];

const DESCRIPTION_TEXT =
  "A clear, foundational overview of what this course covers, who it's designed for, and the key outcomes you'll achieve.";

// Define the shape of the course form state
interface CourseFormState {
  title?: string;
  category?: string;
  extraInfos?: string[];
  topics?: string[];
  requirement?: string;
  image?: string;
  description?: string;
  curriculums?: string[];
  startDate?: string;
  time?: string;
  timeZone?: string;
  classDuration?: number;
  language?: string;
  courseDuration?: number;
  pricePerStudent?: number;
  maxStudent?: number;
  minStudent?: number;
  enrollmentDeadline?: string;
  courseId?: string;
}

const BasicInfoForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { search } = useLocation();

  // FIXED: Added proper type annotation for 's' parameter
  const saved = useAppSelector(
    (state: RootState) => state.courseForm as CourseFormState,
  );

  const [lessonTitle, setLessonTitle] = useState<string>(
    saved.title || "Advanced Python Programming",
  );
  const [category, setCategory] = useState<string>(
    saved.category || "Programming",
  );
  const [benefits, setBenefits] = useState<string[]>(
    saved.extraInfos && saved.extraInfos.length
      ? saved.extraInfos
      : DEFAULT_BENEFITS,
  );
  const [benefitInput, setBenefitInput] = useState<string>("");
  const [topics, setTopics] = useState<string[]>(
    saved.topics && saved.topics.length ? saved.topics : DEFAULT_TOPICS,
  );
  const [topicInput, setTopicInput] = useState<string>("");
  const [requirement, setRequirement] = useState<string>(
    saved.requirement || "",
  );
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const [thumbnailBase64, setThumbnailBase64] = useState<string>(
    saved.image || "",
  );

  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current && !editorRef.current.innerHTML.trim()) {
      const initial = saved.description || "";
      if (initial) {
        editorRef.current.innerHTML = initial;
      } else {
        const bulletsHtml = BULLET_HINTS.map(
          (b: string) =>
            `<li style="color:#6B7280;font-size:0.8125rem;line-height:1.7;">${b}</li>`,
        ).join("");
        editorRef.current.innerHTML = `
          <p style="color:#374151;font-size:0.8125rem;line-height:1.7;margin-bottom:14px;">${DESCRIPTION_TEXT}</p>
          <ul style="list-style:disc;padding-left:1.25rem;margin-top:0;">${bulletsHtml}</ul>
        `;
      }
    }
  }, [saved.description]);

  const execCmd = (command: string, value?: string): void => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
  };

  const applyHeading = (tag: "h1" | "h2" | "h3"): void => {
    editorRef.current?.focus();
    document.execCommand("formatBlock", false, tag);
  };

  const addBenefit = (): void => {
    if (!benefitInput.trim()) return;
    setBenefits((prev: string[]) => [...prev, benefitInput.trim()]);
    setBenefitInput("");
  };

  const addTopic = (): void => {
    if (!topicInput.trim()) return;
    setTopics((prev: string[]) => [...prev, topicInput.trim()]);
    setTopicInput("");
  };

  const handleThumbnailChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;
    setThumbnailFile(file);
    const reader = new FileReader();
    reader.onload = (ev: ProgressEvent<FileReader>) =>
      setThumbnailBase64(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleNext = (): void => {
    const description = editorRef.current?.innerHTML || "";
    dispatch(
      updateBasicInfo({
        title: lessonTitle,
        category,
        description,
        extraInfos: benefits,
        topics,
        requirement,
        image: thumbnailBase64,
      }),
    );
    navigate("/teacher/create-course/lessons" + search);
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 md:p-6 lg:p-8">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-5 sm:mb-6">
          Basic Information
        </h2>

        {/* Lesson Title + Category */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-5 mb-5 sm:mb-6">
          <div className="min-w-0">
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
              Lesson Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={lessonTitle}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setLessonTitle(e.target.value)
              }
              placeholder="Advanced Python Programming"
              className="w-full min-w-0 border border-gray-200 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs sm:text-sm font-medium text-gray-700">
                Add Category
              </label>
              <button
                className="text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer"
                style={{ color: "#4881FF" }}
                onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) =>
                  (e.currentTarget.style.color = "#0151FFD6")
                }
                onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) =>
                  (e.currentTarget.style.color = "#4881FF")
                }
              >
                Add new
              </button>
            </div>
            <div className="relative">
              <select
                value={category}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setCategory(e.target.value)
                }
                className="w-full min-w-0 appearance-none border border-gray-200 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 transition cursor-pointer"
              >
                {["Programming", "Design", "Marketing", "Business"].map(
                  (c: string) => (
                    <option key={c}>{c}</option>
                  ),
                )}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Course Description */}
        <div className="mb-5 sm:mb-6">
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
            Course Description
          </label>

          {/* Toolbar */}
          <div
            className="flex items-center gap-0.5 border border-gray-200 border-b-0 rounded-t-xl px-2 sm:px-3 py-1.5 sm:py-2 flex-wrap"
            style={{ backgroundColor: "#EDEEF0" }}
          >
            <button
              onClick={() => applyHeading("h1")}
              className="text-[10px] sm:text-[11px] font-bold text-gray-600 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded transition hover:opacity-75 cursor-pointer"
              title="Heading 1"
            >
              H<sub>1</sub>
            </button>
            <button
              onClick={() => applyHeading("h2")}
              className="text-[10px] sm:text-[11px] font-bold text-gray-600 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded transition hover:opacity-75 ml-0.5 cursor-pointer"
              title="Heading 2"
            >
              H<sub>2</sub>
            </button>
            <button
              onClick={() => applyHeading("h3")}
              className="text-[10px] sm:text-[11px] font-bold text-gray-600 hover:text-gray-800 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded transition hover:bg-gray-300 ml-0.5 cursor-pointer"
              title="Heading 3"
            >
              H<sub>3</sub>
            </button>
            <div className="w-px h-4 bg-gray-300 mx-1 sm:mx-1.5" />
            <button
              onClick={() => execCmd("bold")}
              className="text-xs sm:text-sm font-bold text-gray-500 hover:text-gray-800 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded transition hover:bg-gray-300 cursor-pointer"
              title="Bold"
            >
              B
            </button>
            <button
              onClick={() => execCmd("italic")}
              className="text-xs sm:text-sm italic text-gray-500 hover:text-gray-800 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded transition hover:bg-gray-300 cursor-pointer"
              title="Italic"
            >
              I
            </button>
            <button
              onClick={() => execCmd("underline")}
              className="text-xs sm:text-sm underline text-gray-500 hover:text-gray-800 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded transition hover:bg-gray-300 cursor-pointer"
              title="Underline"
            >
              U
            </button>
            <div className="w-px h-4 bg-gray-300 mx-1 sm:mx-1.5" />
            <button
              onClick={() => execCmd("insertUnorderedList")}
              className="text-xs sm:text-sm text-gray-500 hover:text-gray-800 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded transition hover:bg-gray-300 cursor-pointer"
              title="Bullet list"
            >
              ≡
            </button>
            <button
              onClick={() => execCmd("insertOrderedList")}
              className="text-xs sm:text-sm text-gray-500 hover:text-gray-800 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded transition hover:bg-gray-300 cursor-pointer"
              title="Numbered list"
            >
              ≣
            </button>
          </div>

          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            className="w-full border border-gray-200 rounded-b-xl px-3 sm:px-4 py-3 text-xs sm:text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400 min-h-[150px] sm:min-h-[180px] transition"
            style={{ lineHeight: "1.7" }}
          />
        </div>

        {/* What will get */}
        <div className="mb-5 sm:mb-6">
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2.5 sm:mb-3">
            What will get
          </label>
          <div className="border border-gray-200 rounded-xl px-3 sm:px-4 py-3 space-y-2.5">
            {benefits.map((item: string, i: number) => (
              <div key={i} className="flex items-center gap-2 sm:gap-2.5">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-400 shrink-0" />
                <span className="text-xs sm:text-sm text-gray-700">{item}</span>
              </div>
            ))}
            <div className="border-t border-gray-100 pt-2.5">
              <div className="flex items-stretch border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-orange-400 transition max-w-xs sm:max-w-sm">
                <input
                  type="text"
                  value={benefitInput}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setBenefitInput(e.target.value)
                  }
                  onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) =>
                    e.key === "Enter" && addBenefit()
                  }
                  placeholder="Type and submit from here"
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-700 placeholder-gray-400 focus:outline-none bg-white min-w-0"
                />
                <button
                  onClick={addBenefit}
                  className="px-3 cursor-pointer sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-gray-700 hover:brightness-90 transition-all duration-200 flex items-center gap-1 shrink-0 whitespace-nowrap"
                  style={{ backgroundColor: "#C6CAD1" }}
                >
                  Add{" "}
                  <span className="text-sm cursor-pointer sm:text-base leading-none">
                    +
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Topic Covered */}
        <div className="mb-5 sm:mb-6">
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2.5 sm:mb-3">
            Topic Covered
          </label>
          <div className="border border-gray-200 rounded-xl px-3 sm:px-4 py-3 space-y-3">
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {topics.map((tag: string, i: number) => (
                <span
                  key={i}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm text-gray-700 hover:brightness-95 transition-all duration-200 cursor-default"
                  style={{ backgroundColor: "#E9ECEF" }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-2.5">
              <div className="flex items-stretch border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-orange-400 transition w-fit">
                <input
                  type="text"
                  value={topicInput}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setTopicInput(e.target.value)
                  }
                  onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) =>
                    e.key === "Enter" && addTopic()
                  }
                  placeholder="Type takeaways"
                  className="px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-gray-700 placeholder-gray-400 focus:outline-none bg-white w-28 sm:w-36"
                />
                <button
                  onClick={addTopic}
                  className="px-3 cursor-pointer sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-gray-700 hover:brightness-90 transition-all duration-200 flex items-center gap-1 shrink-0"
                  style={{ backgroundColor: "#C6CAD1" }}
                >
                  Add{" "}
                  <span className="text-sm cursor-pointer sm:text-base leading-none">
                    +
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Requirement */}
        <div className="mb-5 sm:mb-6">
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2.5 sm:mb-3">
            Requirement
          </label>
          <div className="border border-gray-200 rounded-xl px-3 sm:px-4 py-3 focus-within:ring-2 focus-within:ring-orange-400 transition">
            <div className="flex items-start gap-2">
              <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-gray-500 shrink-0" />
              <input
                type="text"
                value={requirement}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setRequirement(e.target.value)
                }
                placeholder="Type here......"
                className="flex-1 bg-transparent border-none outline-none text-xs sm:text-sm text-gray-700 placeholder-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Thumbnail */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2.5 sm:mb-3">
            Thumbnail
          </label>
          <div className="flex items-center justify-between border border-gray-200 rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 hover:border-gray-300 transition">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                {thumbnailBase64 ? (
                  <img
                    src={thumbnailBase64}
                    alt="thumb"
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="3"
                      fill="#BFDBFE"
                    />
                    <circle cx="8.5" cy="9" r="1.5" fill="#93C5FD" />
                    <path
                      d="M3 16l5-5 4 4 3-3 6 6"
                      stroke="#60A5FA"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
              <span className="text-xs sm:text-sm text-gray-400 truncate">
                {thumbnailFile
                  ? thumbnailFile.name
                  : thumbnailBase64
                    ? "Image selected"
                    : "No file chosen"}
              </span>
            </div>
            <label className="cursor-pointer shrink-0 ml-2 sm:ml-3">
              <input
                type="file"
                accept=".jpg,.jpeg,.png"
                className="hidden"
                onChange={handleThumbnailChange}
              />
              <span
                className="px-3 sm:px-4 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm text-gray-700 font-medium border border-gray-200 hover:brightness-95 transition whitespace-nowrap cursor-pointer"
                style={{ backgroundColor: "#E9F0FC" }}
              >
                Choose file
              </span>
            </label>
          </div>
          <p className="text-[10px] sm:text-xs text-gray-400 mt-1.5">
            Recommended: 800×600px | JPG/PNG
          </p>
        </div>
      </div>

      <StepNavButtons
        nextPath="/teacher/create-course/lessons"
        onNext={handleNext}
      />
    </>
  );
};

export default BasicInfoForm;
