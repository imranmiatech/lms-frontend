// PricingCapacityForm.tsx
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../../redux/hooks/redux-hook";
import {
  updatePricing,
  setCourseId,
  updateCurriculums,
} from "../../../../redux/features/TeacherDashApi/Createcourse/courseFormSlice";
import {
  useCreateCourseMutation,
  useUpdateCourseMutation,
} from "../../../../redux/features/TeacherDashApi/Createcourse/courseApi";
import StepNavButtons from "./StepNavButtons";
import { useCoursePath } from "./useCoursePath";
import toast from "react-hot-toast";
import type { RootState } from "@/redux/store";
import type { CurriculumItem } from "../../../../redux/features/TeacherDashApi/Createcourse/courseTypes";

// ─── Helpers ───────────────────────────────────────────────────────────────

/**
 * ISO string বা plain date যাই হোক → "YYYY-MM-DD" return করে।
 * API-র date field এই format expect করে।
 */
const toPlainDate = (dateStr: string, fallback: string): string => {
  if (!dateStr) return fallback;
  // "2026-07-06T00:00:00.000Z" → "2026-07-06"
  // "2026-07-06" → "2026-07-06" (unchanged)
  return dateStr.substring(0, 10);
};

// ─── NumberInput ───────────────────────────────────────────────────────────

interface NumberInputProps {
  label: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
}

const numberInputStyle = `
  input[type=number]::-webkit-inner-spin-button,
  input[type=number]::-webkit-outer-spin-button {
    opacity: 1;
    height: 28px;
  }
`;

const NumberInput: React.FC<NumberInputProps> = ({
  label,
  value,
  onChange,
  prefix,
}) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      {label}
    </label>
    <div className="flex items-center border border-gray-200 rounded-xl bg-white focus-within:ring-2 focus-within:ring-orange-400 overflow-hidden">
      {prefix && (
        <span className="pl-4 pr-1 text-sm text-gray-900 font-medium select-none">
          {prefix}
        </span>
      )}
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        onWheel={(e) => e.currentTarget.blur()}
        className={`w-full py-2.5 pr-2 text-sm text-gray-900 focus:outline-none bg-transparent ${
          prefix ? "pl-0" : "pl-4"
        }`}
      />
    </div>
  </div>
);

// ─── Component ─────────────────────────────────────────────────────────────

const PricingCapacityForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { search } = useLocation();
  const { basePath } = useCoursePath();

  const saved = useAppSelector((state: RootState) => state.courseForm);

  const [pricePerStudent, setPricePerStudent] = useState<number>(
    saved.pricePerStudent || 210,
  );
  const [maximumStudent, setMaximumStudent] = useState<number>(
    saved.maxStudent || 20,
  );
  const [minimumStudent, setMinimumStudent] = useState<number>(
    saved.minStudent || 5,
  );
  const [enrolmentDeadline, setEnrolmentDeadline] = useState<string>(
    saved.enrollmentDeadline
      ? saved.enrollmentDeadline.split("T")[0]
      : "2026-05-31",
  );

  const [createCourse, { isLoading: isCreating }] = useCreateCourseMutation();
  const [updateCourse, { isLoading: isUpdating }] = useUpdateCourseMutation();

  const isLoading = isCreating || isUpdating;

  const handleNext = async (): Promise<void> => {
    // ── 0. Validate ───────────────────────────────────────────────────────
    const validLessons = (saved.curriculums || []).filter(
      (item) => item.title.trim() !== "",
    );

    if (validLessons.length === 0) {
      toast.error("Go back to Lessons and add at least one lesson title.");
      return;
    }

    // ── 1. Persist pricing to Redux ───────────────────────────────────────
    dispatch(
      updatePricing({
        pricePerStudent,
        minStudent: minimumStudent,
        maxStudent: maximumStudent,
        enrollmentDeadline: enrolmentDeadline
          ? new Date(enrolmentDeadline).toISOString()
          : "",
      }),
    );

    // ── 2. Build payload ──────────────────────────────────────────────────
    const todayPlain = new Date().toISOString().substring(0, 10); // "YYYY-MM-DD"

    // curriculumItems: date must be "YYYY-MM-DD", time must be "HH:MM"
    const curriculumItemsPayload = validLessons.map((item) => ({
      title: item.title,
      date: toPlainDate(item.date, todayPlain), // ← ISO → plain date fix
      time: item.time || "14:00",
    }));

    // startDate: API expects "YYYY-MM-DD"
    const startDatePlain = toPlainDate(saved.startDate, todayPlain);

    // enrollmentDeadline: API expects "YYYY-MM-DD"
    const enrollmentDeadlinePlain = enrolmentDeadline
      ? enrolmentDeadline.substring(0, 10)
      : todayPlain;

    const payload = {
      title: saved.title || "Untitled Course",
      category: saved.category || "General",
      description: saved.description || "",
      requirement: saved.requirement || "",
      topics: saved.topics || [],
      extraInfos: saved.extraInfos || [],
      curriculums: validLessons.map((item) => item.title),
      curriculumItems: curriculumItemsPayload,
      pricePerStudent: Number(pricePerStudent),
      minStudent: Number(minimumStudent),
      maxStudent: Number(maximumStudent),
      classDuration: Number(saved.classDuration || 45),
      time: saved.time || "14:00",
      courseDuration: Number(saved.courseDuration || 8),
      startDate: startDatePlain, // ← "YYYY-MM-DD"
      enrollmentDeadline: enrollmentDeadlinePlain, // ← "YYYY-MM-DD"
      language: saved.language || "English",
      timeZone: saved.timeZone || "UTC-5 (EST)",
      image: saved.image || "",
    };

    // ── 3. Call API ───────────────────────────────────────────────────────
    try {
      if (saved.courseId) {
        // UPDATE existing course
        const res = await updateCourse({
          id: saved.courseId,
          body: payload,
        }).unwrap();

        if (res.data.curriculumItems && res.data.curriculumItems.length > 0) {
          dispatch(
            updateCurriculums(res.data.curriculumItems as CurriculumItem[]),
          );
        }

        toast.success("Course updated!");
        navigate(`/teacher/edit-course/${saved.courseId}/publish` + search);
      } else {
        // CREATE new course
        const res = await createCourse(payload).unwrap();

        dispatch(setCourseId(res.data.id));

        if (res.data.curriculumItems && res.data.curriculumItems.length > 0) {
          dispatch(
            updateCurriculums(res.data.curriculumItems as CurriculumItem[]),
          );
        }

        toast.success("Course created!");
        navigate(`${basePath}/publish` + search);
      }
    } catch (err: unknown) {
      console.error("❌ Course save failed:", err);
      toast.error("Failed to save course. Please try again.");
    }
  };

  return (
    <>
      <style>{numberInputStyle}</style>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Pricing & Capacity
        </h2>

        <div className="border border-gray-200 rounded-2xl p-5 flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <NumberInput
              label="Price per student"
              value={pricePerStudent}
              onChange={setPricePerStudent}
              prefix="$"
            />
            <NumberInput
              label="Maximum student"
              value={maximumStudent}
              onChange={setMaximumStudent}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <NumberInput
              label="Minimum student"
              value={minimumStudent}
              onChange={setMinimumStudent}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enrolment deadline
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={enrolmentDeadline}
                  onChange={(e) => setEnrolmentDeadline(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400
                    [&::-webkit-calendar-picker-indicator]:opacity-0
                    [&::-webkit-calendar-picker-indicator]:absolute
                    [&::-webkit-calendar-picker-indicator]:right-0
                    [&::-webkit-calendar-picker-indicator]:w-10
                    [&::-webkit-calendar-picker-indicator]:h-full
                    [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-gray-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <StepNavButtons
        prevPath={`${basePath}/schedule`}
        nextPath={`${basePath}/publish`}
        onNext={handleNext}
        isLoading={isLoading}
        nextLabel={isLoading ? "Saving..." : "Next"}
      />
    </>
  );
};

export default PricingCapacityForm;
