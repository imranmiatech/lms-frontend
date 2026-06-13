// LessonsForm.tsx
import React, { useState } from "react";
import { Trash2, Plus } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../../redux/hooks/redux-hook";
import { updateCurriculums } from "../../../../redux/features/TeacherDashApi/Createcourse/courseFormSlice";
import StepNavButtons from "./StepNavButtons";
import type { RootState } from "@/redux/store";

interface Lesson {
  id: number;
  title: string;
}

// Define the complete shape of the course form state
interface CourseFormState {
  curriculums?: string[];
  title?: string;
  category?: string;
  description?: string;
  extraInfos?: string[];
  topics?: string[];
  requirement?: string;
  image?: string;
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

const LessonsForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { search } = useLocation();

  // Properly typed selector without 'any'
  const savedCurriculums = useAppSelector((state: RootState): string[] => {
    const courseForm = state.courseForm as CourseFormState;
    return courseForm.curriculums || [];
  });

  const buildInitialLessons = (): Lesson[] => {
    if (savedCurriculums.length > 0) {
      return savedCurriculums.map(
        (title: string, i: number): Lesson => ({
          id: i + 1,
          title,
        }),
      );
    }
    return [
      { id: 1, title: "Advanced Python Programming" },
      { id: 2, title: "" },
      { id: 3, title: "" },
    ];
  };

  const [lessons, setLessons] = useState<Lesson[]>(buildInitialLessons);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const updateLesson = (id: number, title: string): void =>
    setLessons((prev: Lesson[]): Lesson[] =>
      prev.map((l: Lesson): Lesson => (l.id === id ? { ...l, title } : l)),
    );

  const deleteLesson = (id: number): void => {
    if (lessons.length <= 1) return;
    setLessons((prev: Lesson[]): Lesson[] =>
      prev.filter((l: Lesson): boolean => l.id !== id),
    );
  };

  const addLesson = (): void => {
    const newId = Math.max(...lessons.map((l: Lesson): number => l.id)) + 1;
    setLessons((prev: Lesson[]): Lesson[] => [
      ...prev,
      { id: newId, title: "" },
    ]);
  };

  const handleNext = (): void => {
    const curriculums: string[] = lessons
      .map((l: Lesson): string => l.title.trim())
      .filter((t: string): boolean => t !== "");
    dispatch(updateCurriculums(curriculums));
    navigate("/teacher/create-course/schedule" + search);
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 md:p-6 lg:p-8">
        <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-5 md:mb-6">
          Curriculum/ Lesson
        </h2>

        <div className="border border-gray-200 rounded-2xl p-3 sm:p-4 flex flex-col gap-2 sm:gap-3">
          {lessons.map((lesson: Lesson, idx: number) => {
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

                <input
                  type="text"
                  value={lesson.title}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>): void =>
                    updateLesson(lesson.id, e.target.value)
                  }
                  placeholder={`Type the title name of lesson ${idx + 1}`}
                  className="flex-1 text-xs sm:text-sm text-gray-800 placeholder-gray-300 bg-transparent outline-none min-w-0 transition-colors duration-200"
                  style={{ caretColor: "#f97316" }}
                />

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
                    className="text-red-300 hover:text-red-500 transition-colors duration-150 cursor-pointer"
                    tabIndex={isHovered && !isFirst ? 0 : -1}
                    aria-label="Delete lesson"
                  >
                    <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
            );
          })}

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
            aria-label="Add new lesson"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform cursor-pointer duration-200 group-hover:rotate-90" />
            Add Lesson
          </button>
        </div>
      </div>

      <StepNavButtons
        prevPath="/teacher/create-course/basic-info"
        nextPath="/teacher/create-course/schedule"
        onNext={handleNext}
      />
    </>
  );
};

export default LessonsForm;
