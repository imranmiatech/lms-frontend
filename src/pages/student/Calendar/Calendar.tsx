import CalendarStats from "./components/CalendarStats";
import CustomCalendar from "./components/CustomCalendar";
import UpcomingSessionList from "./components/UpcomingSessionList";

export default function CalendarPage() {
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
      <CalendarStats />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CustomCalendar />
        </div>
        <div className="lg:col-span-1">
          <UpcomingSessionList />
        </div>
      </div>
    </div>
  );
}
