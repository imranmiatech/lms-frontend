import { useState, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  ArrowRight,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useGetTutorCalendarQuery } from "../../../redux/features/TeacherDashApi/Calendar/calendarApi";
import type {
  CalendarEvent,
  DayOfWeek,
  TutorCalendarEventStatus,
} from "../../../redux/features/TeacherDashApi/Calendar/calendarTypes";

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const TIMEZONE =
  Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Dhaka";

function formatTime(time: string): string {
  const [hour, minute] = time.split(":").map(Number);
  const period = hour >= 12 ? "PM" : "AM";
  const normalizedHour = hour % 12 || 12;
  return `${normalizedHour}:${String(minute).padStart(2, "0")} ${period}`;
}

function getEventDate(ev: CalendarEvent) {
  const [hour, minute] = ev.startTime.split(":").map(Number);
  return new Date(
    `${ev.date}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`,
  );
}

function getEventBadgeColor(status: TutorCalendarEventStatus) {
  if (status === "completed")
    return "bg-emerald-100 text-emerald-700 border-emerald-300";
  if (status === "upcoming")
    return "bg-orange-100 text-orange-700 border-orange-300";
  return "bg-slate-100 text-slate-700 border-slate-300";
}

const JS_DAY_TO_API: DayOfWeek[] = [
  "SUNDAY",
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
];

export default function CalendarView() {
  const today = new Date();

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth() + 1);
  const [selectedDay, setSelectedDay] = useState(today.getDate());

  const { data, isLoading, isError } = useGetTutorCalendarQuery({
    month: viewMonth,
    year: viewYear,
    timezone: TIMEZONE,
  });

  const monthName = new Date(viewYear, viewMonth - 1, 1).toLocaleString(
    "default",
    { month: "long" },
  );

  const startDayOfMonth = new Date(viewYear, viewMonth - 1, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth, 0).getDate();

  const cells: (number | null)[] = [
    ...Array(startDayOfMonth).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const eventsByDay = useMemo<Record<number, CalendarEvent[]>>(() => {
    const map: Record<number, CalendarEvent[]> = {};
    for (const ev of data?.data.events ?? []) {
      const d = getEventDate(ev).getDate();
      map[d] = [...(map[d] ?? []), ev];
    }
    return map;
  }, [data]);

  const selectedDayEvents: CalendarEvent[] = (
    eventsByDay[selectedDay] ?? []
  ).sort((a, b) => getEventDate(a).getTime() - getEventDate(b).getTime());

  const selectedDayAvailability = useMemo(() => {
    const dow =
      JS_DAY_TO_API[new Date(viewYear, viewMonth - 1, selectedDay).getDay()];
    return (data?.data.availability ?? []).filter((a) => a.dayOfWeek === dow);
  }, [data, selectedDay, viewYear, viewMonth]);

  function prevMonth() {
    if (viewMonth === 1) {
      setViewYear((y) => y - 1);
      setViewMonth(12);
    } else setViewMonth((m) => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 12) {
      setViewYear((y) => y + 1);
      setViewMonth(1);
    } else setViewMonth((m) => m + 1);
  }

  const isCurrentMonth =
    viewYear === today.getFullYear() && viewMonth === today.getMonth() + 1;

  return (
    <div className="bg-[#F9FAFB] min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-medium text-gray-900 leading-tight">
            My Calendar
          </h1>
          <p className="text-[12px] sm:text-[14px] font-light text-gray-500 mt-1">
            View and manage your upcoming lessons
          </p>
        </div>
      </div>

      {/* Loading / Error states */}
      {isLoading && (
        <div className="flex items-center justify-center py-24 gap-3 text-gray-400">
          <Loader2 size={22} className="animate-spin text-orange-400" />
          <span className="text-[14px] font-light">Loading calendar…</span>
        </div>
      )}

      {isError && !isLoading && (
        <div className="flex items-center justify-center py-24 gap-3 text-red-400">
          <AlertCircle size={20} />
          <span className="text-[14px] font-light">
            Failed to load calendar. Please try again.
          </span>
        </div>
      )}

      {!isLoading && !isError && (
        <div className="flex flex-col xl:flex-row gap-5">
          {/* ── Calendar Grid ─────────────────────────────────────────────── */}
          <div className="flex-1 bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm overflow-x-auto">
            {/* Month nav */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[16px] sm:text-[18px] font-medium text-gray-900">
                {monthName} {viewYear}
              </h2>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={prevMonth}
                  className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
                >
                  <ChevronLeft
                    size={18}
                    className="text-gray-400 group-hover:text-gray-900"
                  />
                </button>
                <button
                  type="button"
                  onClick={nextMonth}
                  className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
                >
                  <ChevronRight
                    size={18}
                    className="text-gray-400 group-hover:text-gray-900"
                  />
                </button>
              </div>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 mb-2 min-w-[600px]">
              {WEEK_DAYS.map((d) => (
                <div
                  key={d}
                  className="text-center text-[12px] sm:text-[13px] font-medium py-2 text-gray-400 uppercase tracking-wider"
                >
                  {d}
                </div>
              ))}
            </div>

            {/* Day cells — gap layout matching design */}
            <div className="grid grid-cols-7 gap-1.5 min-w-[600px]">
              {cells.map((day, i) => {
                const isSelected = day === selectedDay;
                const isToday = isCurrentMonth && day === today.getDate();
                const dayEvents = day ? eventsByDay[day] : null;

                return (
                  <div
                    key={i}
                    onClick={() => day && setSelectedDay(day)}
                    className={`rounded-xl min-h-[90px] sm:min-h-[110px] p-2 transition-all cursor-pointer border ${
                      isSelected
                        ? "border-orange-400 bg-orange-50/40"
                        : "border-gray-300 bg-white hover:bg-gray-50"
                    }`}
                  >
                    {day && (
                      <>
                        <span
                          className={`text-[12px] sm:text-[13px] font-medium inline-flex items-center justify-center w-7 h-7 rounded-full transition-all ${
                            isToday
                              ? "bg-orange-500 text-white shadow-md shadow-orange-200"
                              : isSelected
                                ? "text-orange-500"
                                : "text-gray-700"
                          }`}
                        >
                          {day}
                        </span>
                        <div className="mt-1.5 space-y-1">
                          {dayEvents?.map((ev) => (
                            <div
                              key={ev.id}
                              className={`text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded-md truncate font-medium ${
                                ev.type === "GROUP_CLASS"
                                  ? "text-orange-600 bg-orange-100/50"
                                  : "text-purple-600 bg-purple-100/50"
                              }`}
                            >
                              {ev.courseTitle || ev.title}
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Side Panel ───────────────────────────────────────────────── */}
          <div className="w-full xl:w-[320px] shrink-0 space-y-4">
            {/* Upcoming Sessions */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <h3 className="text-[15px] sm:text-[16px] font-medium text-gray-900 mb-5 flex items-center gap-2 border-b border-gray-50 pb-4">
                <Clock size={18} className="text-orange-500" />
                Upcoming: {selectedDay} {monthName}
              </h3>

              <div className="space-y-4">
                {selectedDayEvents.length > 0 ? (
                  selectedDayEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className={`rounded-xl p-4 border-l-4 ${
                        ev.type === "GROUP_CLASS"
                          ? "bg-orange-50/50 border-orange-400"
                          : "bg-purple-50/50 border-purple-400"
                      }`}
                    >
                      <div className="flex justify-between items-start gap-3">
                        <span
                          className={`text-[10px] font-medium uppercase tracking-wider ${
                            ev.type === "GROUP_CLASS"
                              ? "text-orange-500"
                              : "text-purple-500"
                          }`}
                        >
                          {ev.type.replace(/_/g, " ")}
                        </span>
                        <span className="flex items-center gap-1.5 text-[11px] text-gray-500 font-light">
                          <Clock size={12} /> {formatTime(ev.startTime)}
                        </span>
                      </div>
                      <div className="text-[14px] font-medium text-gray-900 mt-1.5">
                        {ev.courseTitle || ev.title}
                      </div>
                      <div className="text-[12px] text-gray-500 mt-1.5">
                        {formatTime(ev.startTime)} - {formatTime(ev.endTime)}
                      </div>
                      <div className="text-[12px] text-gray-500 mt-2">
                        {ev.timezone || data?.data.timezone || "Local timezone"}
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-1 mt-3 text-[11px] font-semibold rounded-full border ${getEventBadgeColor(
                          ev.status,
                        )}`}
                      >
                        {ev.status.replace(/_/g, " ")}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-400 text-sm font-light">
                    No sessions scheduled
                  </div>
                )}
              </div>

              {selectedDayEvents.length > 2 && (
                <button
                  type="button"
                  className="w-full mt-6 py-2.5 text-[13px] font-light text-gray-500 hover:text-orange-600 hover:bg-orange-50 rounded-xl cursor-pointer transition-all border border-dashed border-gray-200 flex items-center justify-center gap-2"
                >
                  View all lessons <ArrowRight size={14} />
                </button>
              )}
            </div>

            {/* Availability for selected day */}
            {selectedDayAvailability.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
                <h3 className="text-[14px] font-medium text-gray-900 mb-3">
                  Availability this day
                </h3>
                <div className="space-y-2">
                  {selectedDayAvailability.map((slot) => (
                    <div
                      key={slot.id}
                      className="flex items-center gap-2 text-[12px] font-light text-gray-600 bg-green-50 border border-green-100 rounded-lg px-3 py-2"
                    >
                      <Clock size={12} className="text-green-500 shrink-0" />
                      {slot.startTime} – {slot.endTime}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
