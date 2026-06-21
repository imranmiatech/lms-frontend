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
import type { RootState } from "@/redux/store";

// Local lesson shape. `id` is either a real backend curriculum-item id
// (once the course/lessons exist on the server) or a temporary client-side
// id (prefixed "temp-") for lessons that haven't been persisted yet.
interface Lesson {
  id: string;
  isPersisted: boolean;
  title: string;
  date: string; // ISO date string, e.g. "2026-07-08T00:00:00.000Z", or ""
  time: string; // "HH:MM AM/PM", or ""
  savingField: "title" | "date" | "time" | null;
}

let tempIdCounter = 0;
const makeTempId = (): string => `temp-${Date.now()}-${tempIdCounter++}`;

// --- Conversion helpers between API formats and native input formats ---

// API date "2026-07-08T00:00:00.000Z" -> input[type=date] "2026-07-08"
const isoToInputDate = (iso: string): string =>
  iso ? iso.substring(0, 10) : "";

// input[type=date] "2026-07-08" -> API ISO "2026-07-08T00:00:00.000Z"
const inputDateToIso = (value: string): string =>
  value ? `${value}T00:00:00.000Z` : "";

// API time "10:00 AM" -> input[type=time] "10:00" (24h)
const apiTimeToInputTime = (apiTime: string): string => {
  if (!apiTime) return "";
  const [time, modifier] = apiTime.trim().split(" ");
  if (!time || !modifier) return "";
  const [hourStr, minuteStr] = time.split(":");
  let hour = parseInt(hourStr, 10);
  if (modifier.toUpperCase() === "AM") {
    if (hour === 12) hour = 0;
  } else if (modifier.toUpperCase() === "PM") {
    if (hour !== 12) hour += 12;
  }
  return `${String(hour).padStart(2, "0")}:${minuteStr}`;
};

// input[type=time] "10:00" (24h) -> API time "10:00 AM"
const inputTimeToApiTime = (value: string): string => {
  if (!value) return "";
  const [hourStr, minuteStr] = value.split(":");
  let hour = parseInt(hourStr, 10);
  const modifier = hour >= 12 ? "PM" : "AM";
  hour = hour % 12;
  if (hour === 0) hour = 12;
  return `${String(hour).padStart(2, "0")}:${minuteStr} ${modifier}`;
};

const TITLE_DEBOUNCE_MS = 600;

const LessonsForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { search } = useLocation();

  const courseId = useAppSelector(
    (state: RootState): string | null => state.courseForm.courseId,
  );

  const savedCurriculums = useAppSelector(
    (state: RootState): CurriculumItem[] => state.courseForm.curriculums || [],
  );

  const [updateCurriculumItemMutation] = useUpdateCurriculumItemMutation();

  const buildInitialLessons = (): Lesson[] => {
    if (savedCurriculums.length > 0) {
      return savedCurriculums.map(
        (item: CurriculumItem): Lesson => ({
          id: item.id,
          isPersisted: true,
          title: item.title,
          date: item.date,
          time: item.time,
          savingField: null,
        }),
      );
    }
    return [
      {
        id: makeTempId(),
        isPersisted: false,
        title: "",
        date: "",
        time: "",
        savingField: null,
      },
      {
        id: makeTempId(),
        isPersisted: false,
        title: "",
        date: "",
        time: "",
        savingField: null,
      },
      {
        id: makeTempId(),
        isPersisted: false,
        title: "",
        date: "",
        time: "",
        savingField: null,
      },
    ];
  };

  const [lessons, setLessons] = useState<Lesson[]>(buildInitialLessons);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Refs to the hidden native date/time inputs, keyed by lesson id,
  // so clicking the icon opens the native picker.
  const dateInputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const timeInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  // Debounce timers for title edits, keyed by lesson id.
  const titleDebounceRefs = useRef<
    Record<string, ReturnType<typeof setTimeout>>
  >({});

  const setLessonField = (id: string, patch: Partial<Lesson>): void => {
    setLessons((prev: Lesson[]): Lesson[] =>
      prev.map((l: Lesson): Lesson => (l.id === id ? { ...l, ...patch } : l)),
    );
  };

  // Pushes a single field update to the backend for an already-persisted
  // lesson, then syncs the redux copy on success. No-ops for lessons that
  // don't have a real backend id yet (those sync on "Next" instead).
  const persistField = async (
    lesson: Lesson,
    field: "title" | "date" | "time",
    body: { title?: string; date?: string; time?: string },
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
      // TODO: surface a toast/error state here once a shared notification
      // pattern is in place. For now, fail silently and keep local edits.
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

  const updateLessonDate = (id: string, inputValue: string): void => {
    const isoDate = inputDateToIso(inputValue);
    setLessonField(id, { date: isoDate });

    const lesson = lessons.find((l) => l.id === id);
    if (!lesson) return;
    persistField({ ...lesson, date: isoDate }, "date", { date: isoDate });
  };

  const updateLessonTime = (id: string, inputValue: string): void => {
    const apiTime = inputTimeToApiTime(inputValue);
    setLessonField(id, { time: apiTime });

    const lesson = lessons.find((l) => l.id === id);
    if (!lesson) return;
    persistField({ ...lesson, time: apiTime }, "time", { time: apiTime });
  };

  const deleteLesson = (id: string): void => {
    if (lessons.length <= 1) return;
    setLessons((prev: Lesson[]): Lesson[] =>
      prev.filter((l: Lesson): boolean => l.id !== id),
    );
    // NOTE: no DELETE /course/{id}/curriculum-items/{curriculumItemId}
    // endpoint has been provided yet — once available, call it here for
    // lessons where isPersisted is true.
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

  const handleNext = (): void => {
    const curriculums: CurriculumItem[] = lessons
      .filter((l: Lesson): boolean => l.title.trim() !== "")
      .map(
        (l: Lesson): CurriculumItem => ({
          id: l.id,
          courseId: courseId || "",
          title: l.title.trim(),
          date: l.date,
          time: l.time,
        }),
      );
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
            const inputDateValue = isoToInputDate(lesson.date);
            const inputTimeValue = apiTimeToInputTime(lesson.time);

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
                      title={inputDateValue ? inputDateValue : "Set date"}
                    >
                      <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                    <input
                      ref={(el) => {
                        dateInputRefs.current[lesson.id] = el;
                      }}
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
                      title={lesson.time ? lesson.time : "Set time"}
                    >
                      <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                    <input
                      ref={(el) => {
                        timeInputRefs.current[lesson.id] = el;
                      }}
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
