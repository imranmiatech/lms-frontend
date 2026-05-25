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
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Curriculum/ Lesson
        </h2>

        <div className="border border-gray-200 rounded-2xl p-4 flex flex-col gap-3">
          {lessons.map((lesson, idx) => (
            <div
              key={lesson.id}
              className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3"
            >
              <span className="text-sm font-medium text-orange-500 shrink-0 w-[88px]">
                Lesson {idx + 1}
                {idx === 0 ? "*:" : ":"}
              </span>
              <input
                type="text"
                value={lesson.title}
                onChange={(e) => updateLesson(lesson.id, e.target.value)}
                placeholder={`Type the title name of lesson ${idx + 1}`}
                className="flex-1 text-sm text-gray-800 placeholder-gray-400 bg-transparent outline-none"
              />
              {idx > 0 && (
                <button
                  onClick={() => deleteLesson(lesson.id)}
                  className="text-red-400 hover:text-red-600 transition shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}

          <button
            onClick={addLesson}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-700 font-medium w-fit hover:bg-gray-50 transition"
          >
            <Plus className="w-4 h-4" /> Add Lesson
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
