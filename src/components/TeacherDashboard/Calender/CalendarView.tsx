import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  Calendar as CalendarIcon,
  Users,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type EventType = "private" | "group";
interface CalEvent {
  label: string;
  type: EventType;
}
interface SidePanelEvent {
  id: number;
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
  { id: 1, type: "Private", title: "Web dev Group", time: "3:00 pm" },
  { id: 2, type: "Group", title: "Python session", time: "5:00 pm" },
];

// ── AnimatedNumber ────────────────────────────────────────────────────────
function AnimatedNumber({ text }: { text: string }) {
  const numeric = parseFloat(text.replace(/[^0-9.]/g, "")) || 0;
  const prefix = text.match(/^[^0-9]*/)?.[0] ?? "";
  const suffix = text.match(/[0-9]([^0-9]*)$/)?.[1] ?? "";

  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const duration = 1000;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) * (1 - progress);
      setCount(Math.round(numeric * eased));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [numeric]);

  return (
    <>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </>
  );
}

// ── Stat Card ─────────────────────────────────────────────────────────────
function StatCard({
  icon,
  label,
  value,
  iconBg,
  iconColor,
  delay,
  className = "",
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  iconBg: string;
  iconColor: string;
  delay: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
      whileHover={{
        y: -5,
        boxShadow: "0 10px 25px -5px rgba(0,0,0,0.08)",
      }}
    >
      <div
        className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center ${iconColor} shrink-0 transition-transform duration-300`}
      >
        {icon}
      </div>
      <div>
        <p className="text-gray-500 text-[12px] sm:text-[13px] font-medium">
          {label}
        </p>
        <p className="text-xl sm:text-2xl font-bold text-gray-900">
          <AnimatedNumber text={String(value)} />
        </p>
      </div>
    </motion.div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────
export default function CalendarView() {
  const today = new Date();
  const currentMonthName = today.toLocaleString("default", { month: "long" });
  const currentYear = today.getFullYear();
  const todayDate = today.getDate();

  const [selectedDay, setSelectedDay] = useState(todayDate);

  const startDayOfMonth = new Date(
    today.getFullYear(),
    today.getMonth(),
    1,
  ).getDay();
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
    <div className="bg-[#F9FAFB] min-h-screen">
      {/* 1. Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-[20px] font-semibold text-gray-900 leading-tight">
            My Calendar
          </h1>
          <p className="text-[12px] sm:text-[14px] text-gray-500 mt-1">
            View and manage your upcoming lessons
          </p>
        </div>
        <button
          type="button"
          className="flex items-center justify-center gap-2 bg-[#F97316] text-white px-5 py-2.5 rounded-xl text-[13px] sm:text-[14px] font-semibold hover:bg-orange-600 transition-all !cursor-pointer w-full sm:w-auto active:scale-95 shadow-sm"
        >
          <Plus size={16} /> Set availability
        </button>
      </div>

      {/* 2. Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard
          icon={<CalendarIcon size={24} />}
          label="Total Sessions"
          value={24}
          iconBg="bg-orange-50"
          iconColor="text-orange-500"
          delay={0}
        />
        <StatCard
          icon={<Users size={24} />}
          label="Total Students"
          value={156}
          iconBg="bg-purple-50"
          iconColor="text-purple-500"
          delay={0.1}
        />
        <StatCard
          icon={<CheckCircle size={24} />}
          label="Completed"
          value={18}
          iconBg="bg-emerald-50"
          iconColor="text-emerald-500"
          delay={0.2}
          className="md:col-span-2 lg:col-span-1"
        />
      </div>

      <div className="flex flex-col xl:flex-row gap-5">
        {/* Calendar Grid */}
        <div className="flex-1 bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm overflow-x-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[16px] sm:text-[18px] font-bold text-gray-900">
              {currentMonthName} {currentYear}
            </h2>
            <div className="flex items-center gap-1">
              <button
                type="button"
                className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors !cursor-pointer group"
              >
                <ChevronLeft
                  size={18}
                  className="text-gray-400 group-hover:text-gray-900"
                />
              </button>
              <button
                type="button"
                className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors !cursor-pointer group"
              >
                <ChevronRight
                  size={18}
                  className="text-gray-400 group-hover:text-gray-900"
                />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 mb-2 min-w-[600px]">
            {WEEK_DAYS.map((d) => (
              <div
                key={d}
                className="text-center text-[12px] sm:text-[13px] font-bold py-2 text-gray-400 uppercase tracking-wider"
              >
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 min-w-[600px] border-t border-l border-gray-50">
            {cells.map((day, i) => {
              const isSelected = day === selectedDay;
              const isToday = day === todayDate;
              const dayEvents = day ? CALENDAR_EVENTS[day] : null;
              return (
                <div
                  key={i}
                  onClick={() => day && setSelectedDay(day)}
                  className={`border-r border-b border-gray-50 min-h-[90px] sm:min-h-[110px] p-2 transition-all !cursor-pointer relative ${isSelected ? "bg-orange-50/30" : "hover:bg-gray-50"}`}
                >
                  {day && (
                    <>
                      <span
                        className={`text-[12px] sm:text-[13px] font-bold inline-flex items-center justify-center w-7 h-7 rounded-full transition-all ${isToday ? "bg-orange-500 text-white shadow-md shadow-orange-200" : isSelected ? "text-orange-500" : "text-gray-700"}`}
                      >
                        {day}
                      </span>
                      <div className="mt-1.5 space-y-1">
                        {dayEvents?.map((ev, idx) => (
                          <div
                            key={idx}
                            className={`text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded-md truncate font-medium ${ev.type === "private" ? "text-orange-600 bg-orange-100/50" : "text-purple-600 bg-purple-100/50"}`}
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
        <div className="w-full xl:w-[320px] shrink-0">
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <h3 className="text-[15px] sm:text-[16px] font-bold text-gray-900 mb-5 flex items-center gap-2 border-b border-gray-50 pb-4">
              <Clock size={18} className="text-orange-500" />
              Upcoming: {selectedDay} {currentMonthName}
            </h3>

            <div className="space-y-4">
              {SIDE_EVENTS.length > 0 ? (
                SIDE_EVENTS.map((ev) => (
                  <div
                    key={ev.id}
                    className={`rounded-xl p-4 border-l-4 group ${ev.type === "Private" ? "bg-purple-50/50 border-purple-400" : "bg-orange-50/50 border-orange-400"}`}
                  >
                    <div className="flex justify-between items-start">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${ev.type === "Private" ? "text-purple-500" : "text-orange-500"}`}
                      >
                        {ev.type}
                      </span>
                      <span className="flex items-center gap-1.5 text-[11px] text-gray-500 font-medium">
                        <Clock size={12} /> {ev.time}
                      </span>
                    </div>
                    <div className="text-[14px] font-bold text-gray-900 mt-1.5">
                      {ev.title}
                    </div>

                    {/* View Details Button - FIXED CURSOR */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        alert(`Viewing details for ${ev.title}`);
                      }}
                      className="mt-3 relative z-10 !cursor-pointer text-[12px] font-semibold text-gray-400 hover:text-orange-600 transition-colors flex items-center gap-1 group/btn"
                    >
                      View details
                      <ArrowRight
                        size={12}
                        className="transition-transform group-hover/btn:translate-x-1"
                      />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-400 text-sm">
                  No sessions scheduled
                </div>
              )}
            </div>

            {/* View All Lessons Button - FIXED CURSOR */}
            <button
              type="button"
              className="w-full relative z-10 mt-6 py-2.5 text-[13px] font-semibold text-gray-500 hover:text-orange-600 hover:bg-orange-50 rounded-xl !cursor-pointer transition-all border border-dashed border-gray-200 flex items-center justify-center gap-2"
            >
              View all lessons <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
