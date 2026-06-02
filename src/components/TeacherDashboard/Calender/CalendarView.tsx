import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  Calendar as CalendarIcon,
  Users,
  CheckCircle,
} from "lucide-react";

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type EventType = "private" | "group";
interface CalEvent {
  label: string;
  type: EventType;
}
interface SidePanelEvent {
  type: string;
  title: string;
  time: string;
}

const CALENDAR_EVENTS: Record<number, CalEvent[]> = {
  12: [
    { label: "web dev group", type: "group" },
    { label: "python session", type: "private" },
  ],
  15: [{ label: "html pro class", type: "private" }],
  19: [{ label: "ml dev classs", type: "private" }],
};

const SIDE_EVENTS: SidePanelEvent[] = [
  { type: "Private", title: "Web dev Group", time: "3:00 pm" },
  { type: "Group", title: "Python session", time: "5:00 pm" },
];

export default function CalendarView() {
  // --- বর্তমান তারিখ ও ক্যালেন্ডার লজিক ---
  const today = new Date();
  const currentMonthName = today.toLocaleString("default", { month: "long" });
  const currentYear = today.getFullYear();
  const todayDate = today.getDate();

  const [selectedDay, setSelectedDay] = useState(todayDate);

  // মাসের প্রথম দিন কোন বার থেকে শুরু (০ = রবিবার)
  const startDayOfMonth = new Date(
    today.getFullYear(),
    today.getMonth(),
    1,
  ).getDay();
  // মাসে মোট কত দিন
  const daysInMonth = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    0,
  ).getDate();

  const cells: (number | null)[] = [
    ...Array(startDayOfMonth).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className=" bg-[#F9FAFB] min-h-screen">
      {/* 1. Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-[20px] font-light text-gray-900 leading-tight">
            My Calendar
          </h1>
          <p className="text-[12px] sm:text-[14px] text-gray-500 mt-1">
            View and manage your upcoming lessons
          </p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-[#F97316] text-white px-5 py-2.5 rounded-xl text-[13px] sm:text-[14px] font-semibold hover:bg-orange-500 transition-colors cursor-pointer w-full sm:w-auto active:scale-95">
          <Plus size={16} /> Set availability
        </button>
      </div>

      {/* 2. Stats Cards (LG: 3, MD: 2, SM: 1) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500 shrink-0">
            <CalendarIcon size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-[12px] sm:text-[13px]">
              Total Sessions
            </p>
            <p className="text-xl sm:text-2xl font-bold text-gray-900">24</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-500 shrink-0">
            <Users size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-[12px] sm:text-[13px]">
              Total Students
            </p>
            <p className="text-xl sm:text-2xl font-bold text-gray-900">156</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4 md:col-span-2 lg:col-span-1">
          <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500 shrink-0">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-gray-500 text-[12px] sm:text-[13px]">
              Completed
            </p>
            <p className="text-xl sm:text-2xl font-bold text-gray-900">18</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-5">
        {/* Calendar Grid */}
        <div className="flex-1 bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm overflow-x-auto">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[16px] sm:text-[18px] font-bold text-gray-900">
              {currentMonthName} {currentYear}
            </h2>
            <div className="flex items-center gap-1">
              <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                <ChevronLeft
                  size={18}
                  className="text-gray-600 cursor-pointer"
                />
              </button>
              <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                <ChevronRight
                  size={18}
                  className="text-gray-600 cursor-pointer"
                />
              </button>
            </div>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 mb-2 min-w-[600px]">
            {WEEK_DAYS.map((d) => (
              <div
                key={d}
                className="text-center text-[12px] sm:text-[13px] font-bold py-2 text-gray-400"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Date Cells */}
          <div className="grid grid-cols-7 min-w-[600px] border-t border-l border-gray-50">
            {cells.map((day, i) => {
              const isSelected = day === selectedDay;
              const isToday = day === todayDate;
              const dayEvents = day ? CALENDAR_EVENTS[day] : null;

              return (
                <div
                  key={i}
                  onClick={() => day && setSelectedDay(day)}
                  className={`border-r border-b border-gray-50 min-h-[90px] sm:min-h-[110px] p-2 transition-all cursor-pointer relative ${
                    isSelected ? "bg-orange-50/30" : "hover:bg-gray-50"
                  }`}
                >
                  {day && (
                    <>
                      <span
                        className={`text-[12px] sm:text-[13px] font-bold inline-flex items-center justify-center w-7 h-7 rounded-full transition-colors ${
                          isToday
                            ? "bg-orange-500 text-white shadow-md shadow-orange-200" // Today হাইলাইট
                            : isSelected
                              ? "text-orange-500"
                              : "text-gray-700"
                        }`}
                      >
                        {day}
                      </span>
                      <div className="mt-1.5 space-y-1">
                        {dayEvents?.map((ev, idx) => (
                          <div
                            key={idx}
                            className={`text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded-md truncate font-medium ${
                              ev.type === "private"
                                ? "text-orange-600 bg-orange-100/50"
                                : "text-purple-600 bg-purple-100/50"
                            }`}
                          >
                            {ev.label}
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

        {/* Side Panel */}
        <div className="w-full xl:w-[300px] shrink-0">
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <h3 className="text-[15px] sm:text-[16px] font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Clock size={18} className="text-orange-500" />
              Upcoming: {selectedDay} {currentMonthName}
            </h3>
            <div className="space-y-3">
              {SIDE_EVENTS.map((ev, i) => (
                <div
                  key={i}
                  className={`rounded-xl p-4 border-l-4 ${ev.type === "Private" ? "bg-purple-50 border-purple-400" : "bg-orange-50 border-orange-400"}`}
                >
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider ${ev.type === "Private" ? "text-purple-500" : "text-orange-500"}`}
                  >
                    {ev.type}
                  </span>
                  <div className="text-[14px] font-bold text-gray-900 mt-1">
                    {ev.title}
                  </div>
                  <div className="flex items-center gap-1.5 mt-2 text-[12px] text-gray-500 font-medium">
                    <Clock size={13} /> {ev.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
