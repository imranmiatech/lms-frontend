// LessonsForm.tsx
import React, { useRef, useState } from "react";
import { Trash2, Plus, Calendar, Clock, Loader2 } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../../redux/hooks/redux-hook";
import {
  updateCurriculums,
  updateCurriculumItem as updateCurriculumItemAction,
} from "../../../../redux/features/TeacherDashApi/Createcourse/courseFormSlice";
import { useUpdateCurriculumItemMutation } from "../../../../redux/features/TeacherDashApi/Createcourse/courseApi";
import type { CurriculumItem } from "../../../../redux/features/TeacherDashApi/Createcourse/courseTypes";
import StepNavButtons from "./StepNavButtons";
import { useCoursePath } from "./useCoursePath";
import type { RootState } from "@/redux/store";

/**
 * Local lesson shape.
 *
 * `id`          – real backend curriculum-item id (once persisted) or a
 *                 temporary "temp-{n}" id for lessons not yet on the server.
 * `isPersisted` – true once the lesson exists in the backend.
 *
 * Time is stored as "HH:MM" (24-hour) throughout this component to match:
 *   • <input type="time"> native value format
 *   • The API field (Swagger shows time: "14:00", NOT "02:00 PM")
 */
interface Lesson {
  id: string;
  isPersisted: boolean;
  title: string;
  date: string;        // ISO date string, e.g. "2026-07-06T00:00:00.000Z", or ""
  time: string;        // "HH:MM" 24-hour, e.g. "14:00", or ""
  savingField: "title" | "date" | "time" | null;
}

let tempIdCounter = 0;
const makeTempId = (): string => `temp-${Date.now()}-${tempIdCounter++}`;

// ─── Date conversion helpers ───────────────────────────────────────────────

/** "2026-07-06T00:00:00.000Z" → "2026-07-06"  (for <input type="date">) */
const isoToInputDate = (iso: string): string =>
  iso ? iso.substring(0, 10) : "";

/** "2026-07-06" → "2026-07-06T00:00:00.000Z"  (for redux / API date field) */
const inputDateToIso = (value: string): string =>
  value ? `${value}T00:00:00.000Z` : "";

// ─── No time conversion needed ─────────────────────────────────────────────
// The API uses "HH:MM" (24-hour) and so does <input type="time">.
// We store and send the value as-is.

const TITLE_DEBOUNCE_MS = 600;

const LessonsForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { search } = useLocation();
  const { basePath } = useCoursePath();

  const courseId = useAppSelector(
    (state: RootState): string | null => state.courseForm.courseId
  );

  const savedCurriculums = useAppSelector(
    (state: RootState): CurriculumItem[] => state.courseForm.curriculums || []
  );

  const [updateCurriculumItemMutation] = useUpdateCurriculumItemMutation();

  const buildInitialLessons = (): Lesson[] => {
    if (savedCurriculums.length > 0) {
      return savedCurriculums.map(
        (item: CurriculumItem): Lesson => ({
          id: item.id,
          isPersisted: true,
          title: item.title,
          date: item.date,   // ISO string from backend
          time: item.time,   // "HH:MM" from backend
          savingField: null,
        })
      );
    }
    return [
      { id: makeTempId(), isPersisted: false, title: "", date: "", time: "", savingField: null },
      { id: makeTempId(), isPersisted: false, title: "", date: "", time: "", savingField: null },
      { id: makeTempId(), isPersisted: false, title: "", date: "", time: "", savingField: null },
    ];
  };

  const [lessons, setLessons] = useState<Lesson[]>(buildInitialLessons);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const dateInputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const timeInputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const titleDebounceRefs = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const setLessonField = (id: string, patch: Partial<Lesson>): void => {
    setLessons((prev: Lesson[]): Lesson[] =>
      prev.map((l: Lesson): Lesson => (l.id === id ? { ...l, ...patch } : l))
    );
  };

  /**
   * Pushes a single field update to the backend for already-persisted lessons.
   * API expects:
   *   date → "YYYY-MM-DD"  (plain date, NOT ISO)
   *   time → "HH:MM"       (24-hour)
   */
  const persistField = async (
    lesson: Lesson,
    field: "title" | "date" | "time",
    body: { title?: string; date?: string; time?: string }
  ): Promise<void> => {
    if (!courseId || !lesson.isPersisted) return;

    setLessonField(lesson.id, { savingField: field });
    try {
      const res = await updateCurriculumItemMutation({
        courseId,
        curriculumItemId: lesson.id,
        body,
      }).unwrap();
      dispatch(updateCurriculumItemAction(res.data));
    } catch (err) {
      // Surface a toast here once a shared notification pattern is in place.
      console.error(`Failed to update lesson ${field}:`, err);
    } finally {
      setLessonField(lesson.id, { savingField: null });
    }
  };

  const updateLessonTitle = (id: string, title: string): void => {
    setLessonField(id, { title });

    const lesson = lessons.find((l) => l.id === id);
    if (!lesson || !lesson.isPersisted || !courseId) return;

    if (titleDebounceRefs.current[id]) {
      clearTimeout(titleDebounceRefs.current[id]);
    }
    titleDebounceRefs.current[id] = setTimeout(() => {
      persistField({ ...lesson, title }, "title", { title });
    }, TITLE_DEBOUNCE_MS);
  };

  /**
   * inputValue: "2026-07-06"  (from <input type="date">)
   * Stored in Redux/lesson as full ISO; sent to API as plain date "2026-07-06".
   */
  const updateLessonDate = (id: string, inputValue: string): void => {
    const isoDate = inputDateToIso(inputValue);
    setLessonField(id, { date: isoDate });

    const lesson = lessons.find((l) => l.id === id);
    if (!lesson) return;
    // API expects plain date "YYYY-MM-DD"
    persistField({ ...lesson, date: isoDate }, "date", { date: inputValue });
  };

  /**
   * inputValue: "14:00"  (from <input type="time">, already 24-hour)
   * Stored and sent as-is; no conversion needed.
   */
  const updateLessonTime = (id: string, inputValue: string): void => {
    setLessonField(id, { time: inputValue });

    const lesson = lessons.find((l) => l.id === id);
    if (!lesson) return;
    persistField({ ...lesson, time: inputValue }, "time", { time: inputValue });
  };

  const deleteLesson = (id: string): void => {
    if (lessons.length <= 1) return;
    setLessons((prev: Lesson[]): Lesson[] =>
      prev.filter((l: Lesson): boolean => l.id !== id)
    );
    // TODO: Call DELETE /course/{courseId}/curriculum-items/{id} once
    // the endpoint is available, for lessons where isPersisted is true.
  };

  const addLesson = (): void => {
    setLessons((prev: Lesson[]): Lesson[] => [
      ...prev,
      {
        id: makeTempId(),
        isPersisted: false,
        title: "",
        date: "",
        time: "",
        savingField: null,
      },
    ]);
  };

  const openDatePicker = (id: string): void => {
    const input = dateInputRefs.current[id];
    if (!input) return;
    if (typeof input.showPicker === "function") {
      input.showPicker();
    } else {
      input.focus();
    }
  };

  const openTimePicker = (id: string): void => {
    const input = timeInputRefs.current[id];
    if (!input) return;
    if (typeof input.showPicker === "function") {
      input.showPicker();
    } else {
      input.focus();
    }
  };

  /**
   * Sync local state to Redux and navigate to the next step.
   *
   * For new (un-persisted) lessons the id is a temp string — that's fine here
   * because PricingCapacityForm rebuilds curriculumItems from Redux and uses
   * title/date/time only (not the id) when posting to the API.
   */
  const handleNext = (): void => {
    const curriculums: CurriculumItem[] = lessons
      .filter((l: Lesson): boolean => l.title.trim() !== "")
      .map(
        (l: Lesson): CurriculumItem => ({
          id: l.id,
          courseId: courseId || "",
          title: l.title.trim(),
          date: l.date,   // ISO string (or "") — converted to plain date on submit
          time: l.time,   // "HH:MM" — used as-is
        })
      );
    dispatch(updateCurriculums(curriculums));
    navigate(`${basePath}/schedule` + search);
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
            // Date display: show plain date for the title attr tooltip
            const inputDateValue = isoToInputDate(lesson.date);
            // Time is already "HH:MM" — use directly
            const inputTimeValue = lesson.time;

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
                    updateLessonTitle(lesson.id, e.target.value)
                  }
                  placeholder={`Type the title name of lesson ${idx + 1}`}
                  className="flex-1 text-xs sm:text-sm text-gray-800 placeholder-gray-300 bg-transparent outline-none min-w-0 transition-colors duration-200"
                  style={{ caretColor: "#f97316" }}
                />

                {lesson.savingField && (
                  <Loader2 className="w-3.5 h-3.5 text-orange-400 animate-spin shrink-0" />
                )}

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
                      title={inputDateValue ? inputDateValue : "Set date"}
                    >
                      <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                    <input
                      ref={(el) => { dateInputRefs.current[lesson.id] = el; }}
                      type="date"
                      value={inputDateValue}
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
                      title={inputTimeValue ? inputTimeValue : "Set time"}
                    >
                      <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                    <input
                      ref={(el) => { timeInputRefs.current[lesson.id] = el; }}
                      type="time"
                      value={inputTimeValue}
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
                    className={`p-1.5 rounded-lg transition-colors duration-150 ${isFirst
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
        prevPath={`${basePath}/basic-info`}
        nextPath={`${basePath}/schedule`}
        onNext={handleNext}
      />
    </>
  );
};

export default LessonsForm;