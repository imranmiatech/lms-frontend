import React, { useState } from "react";
import { Trash2, Plus } from "lucide-react";
import StepNavButtons from "./StepNavButtons";

interface Lesson {
  id: number;
  title: string;
}

const INITIAL_LESSONS: Lesson[] = [
  { id: 1, title: "Advanced Python Programming" },
  { id: 2, title: "" },
  { id: 3, title: "" },
];

const LessonsForm: React.FC = () => {
  const [lessons, setLessons] = useState<Lesson[]>(INITIAL_LESSONS);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const updateLesson = (id: number, title: string) =>
    setLessons((prev) => prev.map((l) => (l.id === id ? { ...l, title } : l)));

  const deleteLesson = (id: number) => {
    if (lessons.length <= 1) return;
    setLessons((prev) => prev.filter((l) => l.id !== id));
  };

  const addLesson = () => {
    const newId = Math.max(...lessons.map((l) => l.id)) + 1;
    setLessons((prev) => [...prev, { id: newId, title: "" }]);
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 md:p-6 lg:p-8">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-5 md:mb-6">
          Curriculum/ Lesson
        </h2>

        <div className="border border-gray-200 rounded-2xl p-3 sm:p-4 flex flex-col gap-2 sm:gap-3">
          {lessons.map((lesson, idx) => {
            const isHovered = hoveredId === lesson.id;
            const isFirst = idx === 0;

            return (
              <div
                key={lesson.id}
                onMouseEnter={() => setHoveredId(lesson.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="flex items-center gap-2 sm:gap-3 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 border transition-all duration-250 ease-in-out"
                style={{
                  borderColor: isHovered ? "#d1d5db" : "#f3f4f6",
                  backgroundColor: isHovered ? "#fafafa" : "#fdfdfd",
                  transform: isHovered ? "translateY(-1px)" : "translateY(0)",
                  boxShadow: isHovered ? "0 2px 8px rgba(0,0,0,0.06)" : "none",
                }}
              >
                {/* Lesson label */}
                <span
                  className="text-xs sm:text-sm font-medium shrink-0 transition-colors duration-200"
                  style={{
                    color: isHovered ? "#f97316" : "#fdba74",
                    minWidth: "72px",
                  }}
                >
                  Lesson {idx + 1}
                  {isFirst ? "*:" : ":"}
                </span>

                {/* Input */}
                <input
                  type="text"
                  value={lesson.title}
                  onChange={(e) => updateLesson(lesson.id, e.target.value)}
                  placeholder={`Type the title name of lesson ${idx + 1}`}
                  className="flex-1 text-xs sm:text-sm text-gray-800 placeholder-gray-300 bg-transparent outline-none min-w-0 transition-colors duration-200"
                  style={{
                    caretColor: "#f97316",
                  }}
                />

                {/* Delete icon — only visible on hover, hidden for first lesson */}
                <div
                  className="shrink-0 transition-all duration-200"
                  style={{
                    opacity: isHovered && !isFirst ? 1 : 0,
                    pointerEvents: isHovered && !isFirst ? "auto" : "none",
                    width: "20px",
                  }}
                >
                  <button
                    onClick={() => deleteLesson(lesson.id)}
                    className="text-red-300 hover:text-red-500 transition-colors duration-150"
                    tabIndex={isHovered && !isFirst ? 0 : -1}
                  >
                    <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
            );
          })}

          {/* Add Lesson button */}
          <button
            onClick={addLesson}
            className="
              group flex cursor-pointer items-center gap-1.5 sm:gap-2
              px-3 sm:px-4 py-2 sm:py-2.5
              border border-dashed border-gray-200
              rounded-xl text-xs sm:text-sm text-gray-400 font-medium
              w-fit mt-1
              hover:border-orange-300 hover:text-orange-500 hover:bg-orange-50
              transition-all duration-200 ease-in-out
              active:scale-95
            "
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform cursor-pointer duration-200 group-hover:rotate-90" />
            Add Lesson
          </button>
        </div>
      </div>

      <StepNavButtons
        prevPath="/teacher/create-course/basic-info"
        nextPath="/teacher/create-course/schedule"
      />
    </>
  );
};

export default LessonsForm;
