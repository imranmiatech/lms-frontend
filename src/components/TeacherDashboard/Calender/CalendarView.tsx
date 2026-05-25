import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, Plus } from "lucide-react";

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
  13: [{ label: "data entry wit...", type: "group" }],
  15: [{ label: "html pro class", type: "private" }],
  16: [{ label: "web dev group", type: "group" }],
  19: [{ label: "ml dev classs", type: "private" }],
  20: [{ label: "advance pyth...", type: "private" }],
  21: [{ label: "dev fundame...", type: "group" }],
};

const SIDE_EVENTS: SidePanelEvent[] = [
  { type: "Private", title: "Web dev Group", time: "3:00 pm" },
  { type: "Group", title: "Python session", time: "5:00 pm" },
];

function EventPill({ event }: { event: CalEvent }) {
  return (
    <div
      className={`text-[10px] px-1 py-0.5 rounded truncate ${
        event.type === "private"
          ? "text-orange-500 bg-orange-50"
          : "text-purple-500 bg-purple-50"
      }`}
    >
      {event.label}
    </div>
  );
}

function SidePanelCard({ event }: { event: SidePanelEvent }) {
  const isPrivate = event.type === "Private";
  return (
    <div
      className={`rounded-xl p-4 ${isPrivate ? "bg-purple-50" : "bg-orange-50"}`}
    >
      <span
        className={`text-[11px] font-medium ${isPrivate ? "text-purple-500" : "text-orange-400"}`}
      >
        {event.type}
      </span>
      <div className="text-[14px] font-semibold text-gray-900 mt-0.5">
        {event.title}
      </div>
      <div className="flex items-center gap-1.5 mt-1 text-[12px] text-gray-500">
        <Clock size={12} /> {event.time}
      </div>
    </div>
  );
}

export default function CalendarView() {
  const [selectedDay, setSelectedDay] = useState(12);

  // May 2026: starts on Friday → index 5
  const START_DAY = 5;
  const TOTAL_DAYS = 31;
  const cells: (number | null)[] = [
    ...Array(START_DAY).fill(null),
    ...Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1),
  ];

  return (
    <div className="p-8 bg-[#F9FAFB] min-h-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-[28px] font-bold text-gray-900">
            Calendar & Availability
          </h1>
          <p className="text-[14px] text-gray-500 mt-1">
            Manage your schedule and set availability
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#F97316] text-white px-5 py-2.5 rounded-xl text-[14px] font-semibold hover:bg-orange-500 transition-colors">
          <Plus size={16} /> Set availability
        </button>
      </div>

      <div className="flex gap-5">
        {/* Calendar Grid */}
        <div className="flex-1 bg-white rounded-2xl border border-gray-200 p-5">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[18px] font-bold text-gray-900">May 2026</h2>
            <div className="flex items-center gap-1">
              <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                <ChevronLeft size={18} className="text-gray-600" />
              </button>
              <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                <ChevronRight size={18} className="text-gray-600" />
              </button>
            </div>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 mb-1">
            {WEEK_DAYS.map((d) => (
              <div
                key={d}
                className={`text-center text-[13px] font-semibold py-2 ${
                  d === "Mon" ? "text-gray-900" : "text-gray-400"
                }`}
              >
                {d}
              </div>
            ))}
          </div>

          {/* Date Cells */}
          <div className="grid grid-cols-7">
            {cells.map((day, i) => {
              const isSelected = day === selectedDay;
              const dayEvents = day ? CALENDAR_EVENTS[day] : null;
              return (
                <div
                  key={i}
                  onClick={() => day && setSelectedDay(day)}
                  className={`border border-gray-100 min-h-[88px] p-1.5 cursor-pointer transition-colors ${
                    isSelected
                      ? "border-orange-400 bg-orange-50 rounded-lg"
                      : "hover:bg-gray-50"
                  }`}
                >
                  {day && (
                    <>
                      <span
                        className={`text-[13px] font-medium ${
                          isSelected ? "text-orange-500" : "text-gray-700"
                        }`}
                      >
                        {day}
                      </span>
                      <div className="mt-1 space-y-0.5">
                        {dayEvents?.map((ev, idx) => (
                          <EventPill key={idx} event={ev} />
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
        <div className="w-[260px] shrink-0">
          <div className="bg-white rounded-2xl border border-gray-200 p-5">
            <h3 className="text-[16px] font-bold text-gray-900 mb-4">
              June 12, 2024
            </h3>
            <div className="space-y-3">
              {SIDE_EVENTS.map((ev, i) => (
                <SidePanelCard key={i} event={ev} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
