// LessonsForm.tsx
import React, { useState, useRef } from "react";
import { Trash2, Plus, Calendar, Clock } from "lucide-react";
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
  date: string; // ISO date string, e.g. "2026-06-20"
  time: string; // "HH:MM"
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
          date: "",
          time: "",
        }),
      );
    }
    return [
      { id: 1, title: "Advanced Python Programming", date: "", time: "" },
      { id: 2, title: "", date: "", time: "" },
      { id: 3, title: "", date: "", time: "" },
    ];
  };

  const [lessons, setLessons] = useState<Lesson[]>(buildInitialLessons);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  // Refs to the hidden native date/time inputs, keyed by lesson id,
  // so clicking the icon opens the native picker.
  const dateInputRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const timeInputRefs = useRef<Record<number, HTMLInputElement | null>>({});

  const updateLesson = (id: number, title: string): void =>
    setLessons((prev: Lesson[]): Lesson[] =>
      prev.map((l: Lesson): Lesson => (l.id === id ? { ...l, title } : l)),
    );

  const updateLessonDate = (id: number, date: string): void => {
    setLessons((prev: Lesson[]): Lesson[] =>
      prev.map((l: Lesson): Lesson => (l.id === id ? { ...l, date } : l)),
    );
    // TODO: wire to API — e.g. dispatch(updateLessonSchedule({ id, date }))
    // or call a PATCH endpoint once the backend route is available.
  };

  const updateLessonTime = (id: number, time: string): void => {
    setLessons((prev: Lesson[]): Lesson[] =>
      prev.map((l: Lesson): Lesson => (l.id === id ? { ...l, time } : l)),
    );
    // TODO: wire to API — e.g. dispatch(updateLessonSchedule({ id, time }))
    // or call a PATCH endpoint once the backend route is available.
  };

  const deleteLesson = (id: number): void => {
    if (lessons.length <= 1) return;
    setLessons((prev: Lesson[]): Lesson[] =>
      prev.filter((l: Lesson): boolean => l.id !== id),
    );
    // TODO: wire to API — e.g. dispatch(deleteLessonById(id)) once the
    // lesson already exists on the backend (has a real courseId/lessonId).
  };

  const addLesson = (): void => {
    const newId = Math.max(...lessons.map((l: Lesson): number => l.id)) + 1;
    setLessons((prev: Lesson[]): Lesson[] => [
      ...prev,
      { id: newId, title: "", date: "", time: "" },
    ]);
  };

  const openDatePicker = (id: number): void => {
    const input = dateInputRefs.current[id];
    if (!input) return;
    // showPicker is supported in modern browsers; fall back to focus().
    if (typeof input.showPicker === "function") {
      input.showPicker();
    } else {
      input.focus();
    }
  };

  const openTimePicker = (id: number): void => {
    const input = timeInputRefs.current[id];
    if (!input) return;
    if (typeof input.showPicker === "function") {
      input.showPicker();
    } else {
      input.focus();
    }
  };

  const handleNext = (): void => {
    const curriculums: string[] = lessons
      .map((l: Lesson): string => l.title.trim())
      .filter((t: string): boolean => t !== "");
    dispatch(updateCurriculums(curriculums));
    // Lesson-level date/time currently live only in local state above and
    // are pushed to the backend via updateLessonDate / updateLessonTime
    // (see TODOs) once the lesson-scheduling API is integrated.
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

                {/* Date / Time / Delete action icons */}
                <div
                  className="flex items-center gap-1 sm:gap-1.5 shrink-0 transition-opacity duration-200"
                  style={{ opacity: isHovered ? 1 : 0.55 }}
                >
                  {/* Date picker */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => openDatePicker(lesson.id)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-orange-500 hover:bg-orange-50 transition-colors duration-150 cursor-pointer"
                      aria-label={`Set date for lesson ${idx + 1}`}
                      title={lesson.date ? lesson.date : "Set date"}
                    >
                      <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                    <input
                      ref={(el) => {
                        dateInputRefs.current[lesson.id] = el;
                      }}
                      type="date"
                      value={lesson.date}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        updateLessonDate(lesson.id, e.target.value)
                      }
                      className="absolute inset-0 w-full h-full opacity-0 pointer-events-none"
                      tabIndex={-1}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Time picker */}
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => openTimePicker(lesson.id)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-orange-500 hover:bg-orange-50 transition-colors duration-150 cursor-pointer"
                      aria-label={`Set time for lesson ${idx + 1}`}
                      title={lesson.time ? lesson.time : "Set time"}
                    >
                      <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                    <input
                      ref={(el) => {
                        timeInputRefs.current[lesson.id] = el;
                      }}
                      type="time"
                      value={lesson.time}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        updateLessonTime(lesson.id, e.target.value)
                      }
                      className="absolute inset-0 w-full h-full opacity-0 pointer-events-none"
                      tabIndex={-1}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Delete */}
                  <button
                    type="button"
                    onClick={() => deleteLesson(lesson.id)}
                    disabled={isFirst}
                    className={`p-1.5 rounded-lg transition-colors duration-150 ${
                      isFirst
                        ? "text-gray-200 cursor-not-allowed"
                        : "text-red-300 hover:text-red-500 hover:bg-red-50 cursor-pointer"
                    }`}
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
