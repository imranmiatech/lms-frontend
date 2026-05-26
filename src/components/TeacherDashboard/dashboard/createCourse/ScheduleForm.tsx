import React, { useState } from "react";
import { ChevronDown, Calendar, Clock } from "lucide-react";
import StepNavButtons from "./StepNavButtons";

const TIME_ZONES = [
  "UTC-5 (EST)",
  "UTC-6 (CST)",
  "UTC-7 (MST)",
  "UTC-8 (PST)",
  "UTC+0 (GMT)",
  "UTC+5:30 (IST)",
  "UTC+6 (BST)",
];
const CLASS_DURATIONS = [
  "30 minute",
  "45 minute",
  "60 minute",
  "90 minute",
  "120 minute",
];
const LANGUAGES = ["English", "Spanish", "French", "German", "Bangla"];
const COURSE_DURATIONS = [
  "4 week",
  "6 week",
  "8 week",
  "10 week",
  "12 week",
  "16 week",
];

const ScheduleForm: React.FC = () => {
  const [startDate, setStartDate] = useState("2026-07-06");
  const [time, setTime] = useState("14:00");
  const [timeZone, setTimeZone] = useState("UTC-5 (EST)");
  const [classDuration, setClassDuration] = useState("45 minute");
  const [language, setLanguage] = useState("English");
  const [coursesDuration, setCoursesDuration] = useState("8 week");

  const SelectField = ({
    label,
    value,
    onChange,
    options,
  }: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    options: string[];
  }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400"
        >
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
    </div>
  );

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Schedule Setup
        </h2>

        <div className="border border-gray-200 rounded-2xl p-5 flex flex-col gap-5">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Start Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400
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

            {/* Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Time
              </label>
              <div className="relative">
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400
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

          {/* Row 2 */}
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
              onChange={setClassDuration}
              options={CLASS_DURATIONS}
            />
          </div>

          {/* Row 3 */}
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
              onChange={setCoursesDuration}
              options={COURSE_DURATIONS}
            />
          </div>
        </div>
      </div>

      <StepNavButtons
        prevPath="/teacher/create-course/lessons"
        nextPath="/teacher/create-course/pricing-capacity"
      />
    </>
  );
};

export default ScheduleForm;
