import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
} from "date-fns";
import { StudentCalendarEvent } from "@/redux/features/studentDashboard/dashboard/dashboardApi";

interface CustomCalendarProps {
  currentMonth: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  events: StudentCalendarEvent[];
  isLoading?: boolean;
}

export default function CustomCalendar({
  currentMonth,
  onPrevMonth,
  onNextMonth,
  events,
  isLoading,
}: CustomCalendarProps) {
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  // Generate the days for the grid
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const daysInGrid = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  // Get sessions for a specific day
  const getSessionsForDay = (date: Date) => {
    return events.filter((event) => {
      // event.date is "YYYY-MM-DD"
      // compare with the local date formatted as "yyyy-MM-dd"
      return event.date === format(date, "yyyy-MM-dd");
    });
  };

  // Assign color style consistently based on a hash of the lesson title or just cycle through colors
  const getEventStyle = (title: string) => {
    const hash = title
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const colors = [
      "bg-[#FFF3E0] text-[#F97316]", // orange
      "bg-[#E0E7FF] text-[#4F46E5]", // blue
      "bg-[#F3E8FF] text-[#9333EA]", // purple
      "bg-[#DCFCE7] text-[#16A34A]", // green
    ];
    return colors[hash % colors.length];
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-[24px] p-6 lg:p-8 border border-gray-100 shadow-sm w-full">
        <div className="flex justify-center items-center h-64 text-gray-500">
          Loading calendar...
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[24px] p-6 lg:p-8 border border-gray-100 shadow-sm w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-[24px] font-semibold text-[#111827]">
          {format(currentMonth, "MMMM yyyy")}
        </h2>
        <div className="flex items-center gap-4">
          <button
            onClick={onPrevMonth}
            className="text-gray-400 hover:text-gray-700 transition-colors"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </button>
          <button
            onClick={onNextMonth}
            className="text-gray-400 hover:text-gray-700 transition-colors"
          >
            <ChevronRight size={20} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto pb-2 -mx-2 px-2 sm:mx-0 sm:px-0">
        <div className="min-w-[500px]">
          {/* Days of Week */}
          <div className="grid grid-cols-7 gap-3 sm:gap-4 mb-4 text-center">
            {daysOfWeek.map((day) => (
              <div
                key={day}
                className={`text-[14px] font-medium pb-2 ${
                  day === "Mon" ? "text-[#111827]" : "text-[#9CA3AF]"
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-7 gap-3 sm:gap-4">
            {daysInGrid.map((date, index) => {
              if (!isSameMonth(date, monthStart)) {
                return (
                  <div key={index} className="min-h-[70px] sm:min-h-[90px]" />
                );
              }

              const isActive = isSameDay(date, selectedDate);
              const dayEvents = getSessionsForDay(date);

              return (
                <div
                  key={index}
                  onClick={() => setSelectedDate(date)}
                  className={`min-h-[70px] sm:min-h-[110px] rounded-2xl p-2 sm:p-3 flex flex-col gap-1 transition-all cursor-pointer ${
                    isActive
                      ? "border-2 border-[#EC8936] bg-[#F8FAFC]"
                      : "border border-gray-200 hover:border-gray-300 bg-white"
                  }`}
                >
                  <span
                    className={`text-[13px] sm:text-[14px] font-medium mb-1 ${
                      isActive ? "text-[#EC8936]" : "text-[#374151]"
                    }`}
                  >
                    {format(date, "d")}
                  </span>

                  <div className="flex flex-col gap-1 sm:gap-1.5">
                    {dayEvents.map((event, i) => (
                      <span
                        key={i}
                        className={`text-[10px] sm:text-[12px] font-medium px-1.5 sm:px-2 py-0.5 rounded-md w-fit leading-tight ${getEventStyle(
                          event.title || event.courseTitle,
                        )}`}
                        title={event.title || event.courseTitle}
                      >
                        {event.startTime ||
                          format(new Date(event.startsAt), "h:mm a")}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
