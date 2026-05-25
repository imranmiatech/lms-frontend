import React, { useState } from "react";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import StepNavButtons from "./StepNavButtons";

const DEFAULT_BENEFITS = [
  "8 live sessions per week",
  "Certificate of completion",
  "Private Discord community",
];

const DEFAULT_TOPICS = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

const BasicInfoForm: React.FC = () => {
  const [lessonTitle, setLessonTitle] = useState("Advanced Python Programming");
  const [category, setCategory] = useState("Programming");
  const [description, setDescription] = useState(
    "A clear, foundational overview of what Adult Family Homes are, who they serve, and why they exist in Washington State. A clear, foundational overview of what Adult Family Homes are, who they serve, and why they exist in Washington State.",
  );
  const [benefits, setBenefits] = useState<string[]>(DEFAULT_BENEFITS);
  const [benefitInput, setBenefitInput] = useState("");
  const [topics, setTopics] = useState<string[]>(DEFAULT_TOPICS);
  const [topicInput, setTopicInput] = useState("");
  const [requirement, setRequirement] = useState("");
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);

  const addBenefit = () => {
    if (!benefitInput.trim()) return;
    setBenefits((prev) => [...prev, benefitInput.trim()]);
    setBenefitInput("");
  };

  const addTopic = () => {
    if (!topicInput.trim()) return;
    setTopics((prev) => [...prev, topicInput.trim()]);
    setTopicInput("");
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Basic Information
        </h2>

        {/* ── Lesson Title + Category ────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Lesson Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={lessonTitle}
              onChange={(e) => setLessonTitle(e.target.value)}
              placeholder="Advanced Python Programming"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-medium text-gray-700">
                Add Category
              </label>
              <button className="text-sm font-medium text-orange-500 hover:text-orange-600">
                Add new
              </button>
            </div>
            <div className="relative">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full appearance-none border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                {["Programming", "Design", "Marketing", "Business"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* ── Course Description ────────────────────────────────── */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Course Description
          </label>
          {/* Toolbar */}
          <div className="flex items-center gap-1 border border-gray-200 border-b-0 rounded-t-xl px-3 py-2 bg-white">
            {["H₁", "H₂", "H₃"].map((h) => (
              <button
                key={h}
                className="text-xs font-bold text-gray-500 hover:text-gray-800 px-1.5 py-1 rounded"
              >
                {h}
              </button>
            ))}
            <div className="w-px h-4 bg-gray-200 mx-1" />
            <button className="text-sm font-bold   text-gray-500 hover:text-gray-800 px-1.5 py-1 rounded">
              B
            </button>
            <button className="text-sm italic       text-gray-500 hover:text-gray-800 px-1.5 py-1 rounded">
              I
            </button>
            <button className="text-sm underline    text-gray-500 hover:text-gray-800 px-1.5 py-1 rounded">
              U
            </button>
            <div className="w-px h-4 bg-gray-200 mx-1" />
            <button className="text-sm text-gray-500 hover:text-gray-800 px-1.5 py-1 rounded">
              ≡
            </button>
            <button className="text-sm text-gray-500 hover:text-gray-800 px-1.5 py-1 rounded">
              ≣
            </button>
          </div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
            className="w-full border border-gray-200 rounded-b-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
          />
        </div>

        {/* ── What will get ─────────────────────────────────────── */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            What will get
          </label>
          <div className="flex flex-col gap-2 mb-3">
            {benefits.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                <span className="text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={benefitInput}
              onChange={(e) => setBenefitInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addBenefit()}
              placeholder="Type and submit from here"
              className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <button
              onClick={addBenefit}
              className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
            >
              Add +
            </button>
          </div>
        </div>

        {/* ── Topic Covered ─────────────────────────────────────── */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Topic Covered
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {topics.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-full border border-gray-200 text-sm text-gray-700"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={topicInput}
              onChange={(e) => setTopicInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTopic()}
              placeholder="Type takeaways"
              className="w-40 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <button
              onClick={addTopic}
              className="px-4 py-2.5 rounded-xl bg-orange-500 text-sm font-medium text-white hover:bg-orange-600 transition"
            >
              Add +
            </button>
          </div>
        </div>

        {/* ── Requirement ───────────────────────────────────────── */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Requirement
          </label>
          <ul className="list-disc list-inside">
            <li>
              <input
                type="text"
                value={requirement}
                onChange={(e) => setRequirement(e.target.value)}
                placeholder="Type here......"
                className="inline-block bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400 w-64"
              />
            </li>
          </ul>
        </div>

        {/* ── Thumbnail ─────────────────────────────────────────── */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Thumbnail
          </label>
          <div className="flex items-center justify-between border border-gray-200 rounded-xl px-4 py-2.5">
            <div className="flex items-center gap-3">
              {/* Image icon */}
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
              </div>
              <span className="text-sm text-gray-400">
                {thumbnailFile ? thumbnailFile.name : "No file choosen"}
              </span>
            </div>
            <label className="cursor-pointer">
              <input
                type="file"
                accept=".jpg,.jpeg,.png"
                className="hidden"
                onChange={(e) => setThumbnailFile(e.target.files?.[0] ?? null)}
              />
              <span className="px-4 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition">
                Choose file
              </span>
            </label>
          </div>
          <p className="text-xs text-gray-400 mt-1.5">
            Recommended: 800×600px | JPG/PNG
          </p>
        </div>
      </div>

      <StepNavButtons nextPath="/teacher/create-course/lessons" />
    </>
  );
};

export default BasicInfoForm;
