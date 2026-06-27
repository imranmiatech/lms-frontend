// ScheduleForm.tsx
import React, { useState } from "react";
import { ChevronDown, Calendar, Clock } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../../redux/hooks/redux-hook";
import { updateSchedule } from "../../../../redux/features/TeacherDashApi/Createcourse/courseFormSlice";
import StepNavButtons from "./StepNavButtons";
import { useCoursePath } from "./useCoursePath";
import type { RootState } from "@/redux/store";

const TIME_ZONES = [
  "UTC-5 (EST)",
  "UTC-8 (PST)",
  "UTC+0 (GMT)",
  "UTC+1 (CET)",
  "UTC+6 (BST)",
  "UTC+8 (CST)",
];
const CLASS_DURATIONS = [45, 60, 90, 120];
const CLASS_DURATION_LABELS = [
  "45 minute",
  "60 minute",
  "90 minute",
  "120 minute",
];
const LANGUAGES = ["English", "Spanish", "French", "German", "Bangla"];
const COURSE_DURATIONS = [4, 6, 8, 10, 12, 16];
const COURSE_DURATION_LABELS = [
  "4 week",
  "6 week",
  "8 week",
  "10 week",
  "12 week",
  "16 week",
];

interface SelectFieldProps {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  options: string[];
  values?: (string | number)[];
}

const SelectField: React.FC<SelectFieldProps> = ({
  label,
  value,
  onChange,
  options,
  values,
}) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-2">
      {label}
    </label>
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer"
      >
        {options.map((o, i) => (
          <option key={o} value={values ? values[i] : o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
    </div>
  </div>
);

const ScheduleForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { search } = useLocation();
  const { basePath } = useCoursePath();

  // RootState is the correct alias (re-exported from store as both RootState and AppRootState)
  const saved = useAppSelector((state: RootState) => state.courseForm);

  /**
   * startDate: stored as ISO in redux (e.g. "2026-07-06T00:00:00.000Z").
   * <input type="date"> needs "YYYY-MM-DD", so we strip the time part.
   */
  const [startDate, setStartDate] = useState(
    saved.startDate ? saved.startDate.split("T")[0] : "2026-07-06"
  );

  /**
   * time: stored as "HH:MM" 24-hour in redux — matches <input type="time">
   * and the API field directly. No conversion needed.
   */
  const [time, setTime] = useState(saved.time || "14:00");
  const [timeZone, setTimeZone] = useState(saved.timeZone || "UTC-5 (EST)");
  const [classDuration, setClassDuration] = useState(saved.classDuration || 45);
  const [language, setLanguage] = useState(saved.language || "English");
  const [coursesDuration, setCoursesDuration] = useState(
    saved.courseDuration || 8
  );

  const handleNext = (): void => {
    dispatch(
      updateSchedule({
        // Store as full ISO for easy Date construction later
        startDate: startDate ? new Date(startDate).toISOString() : "",
        // "HH:MM" 24-hour — matches API and <input type="time">
        time,
        timeZone,
        classDuration: Number(classDuration),
        language,
        courseDuration: Number(coursesDuration),
      })
    );
    navigate(`${basePath}/pricing-capacity` + search);
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Schedule Setup
        </h2>

        <div className="border border-gray-200 rounded-2xl p-5 flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer
                    [&::-webkit-calendar-picker-indicator]:opacity-0
                    [&::-webkit-calendar-picker-indicator]:absolute
                    [&::-webkit-calendar-picker-indicator]:right-0
                    [&::-webkit-calendar-picker-indicator]:w-10
                    [&::-webkit-calendar-picker-indicator]:h-full
                    [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time
              </label>
              <div className="relative">
                {/*
                  <input type="time"> natively uses "HH:MM" 24-hour format,
                  which matches our redux storage and the API. No conversion needed.
                */}
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer
                    [&::-webkit-calendar-picker-indicator]:opacity-0
                    [&::-webkit-calendar-picker-indicator]:absolute
                    [&::-webkit-calendar-picker-indicator]:right-0
                    [&::-webkit-calendar-picker-indicator]:w-10
                    [&::-webkit-calendar-picker-indicator]:h-full
                    [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                />
                <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <SelectField
              label="Time Zone"
              value={timeZone}
              onChange={setTimeZone}
              options={TIME_ZONES}
            />
            <SelectField
              label="Class duration"
              value={classDuration}
              onChange={(v) => setClassDuration(Number(v))}
              options={CLASS_DURATION_LABELS}
              values={CLASS_DURATIONS}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <SelectField
              label="Language"
              value={language}
              onChange={setLanguage}
              options={LANGUAGES}
            />
            <SelectField
              label="Courses duration"
              value={coursesDuration}
              onChange={(v) => setCoursesDuration(Number(v))}
              options={COURSE_DURATION_LABELS}
              values={COURSE_DURATIONS}
            />
          </div>
        </div>
      </div>

      <StepNavButtons
        prevPath={`${basePath}/lessons`}
        nextPath={`${basePath}/pricing-capacity`}
        onNext={handleNext}
      />
    </>
  );
};

export default ScheduleForm;