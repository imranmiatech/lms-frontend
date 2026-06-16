import { useState } from "react";
import { addMonths, subMonths } from "date-fns";
import CalendarStats from "./components/CalendarStats";
import CustomCalendar from "./components/CustomCalendar";
import UpcomingSessionList from "./components/UpcomingSessionList";
import { useGetStudentCalendarQuery } from "@/redux/features/studentDashboard/dashboard/dashboardApi";

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());


  const { data: calendarResponse, isLoading } = useGetStudentCalendarQuery();

  const calendarData = calendarResponse?.data;

  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-[28px] font-semibold text-[#111827] mb-2">
          My Calendar
        </h1>
        <p className="text-[15px] text-[#6B7280]">
          View and manage your upcoming lessons
        </p>
      </div>

      {/* Top Stats */}
      <CalendarStats summary={calendarData?.summary} isLoading={isLoading} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CustomCalendar 
            currentMonth={currentMonth}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
            events={calendarData?.events || []}
            isLoading={isLoading}
          />
        </div>
        <div className="lg:col-span-1">
          <UpcomingSessionList 
            upcomingSessions={calendarData?.upcomingSessions || []}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}
