import { ArrowRight, Calendar } from "lucide-react";
import { StudentCalendarSession } from "@/redux/features/studentDashboard/dashboard/dashboardApi";
import { format } from "date-fns";

interface UpcomingSessionListProps {
  upcomingSessions?: StudentCalendarSession[];
  isLoading?: boolean;
}

export default function UpcomingSessionList({ upcomingSessions, isLoading }: UpcomingSessionListProps) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm h-fit flex flex-col">
      <h2 className="text-[18px] font-semibold text-[#374151] mb-6">
        Upcoming Session
      </h2>

      <div className="flex flex-col gap-4 flex-1">
        {isLoading ? (
          <div className="w-full py-8 flex items-center justify-center text-gray-400">Loading sessions...</div>
        ) : !upcomingSessions || upcomingSessions.length === 0 ? (
          <div className="w-full p-6 text-center text-gray-500 bg-gray-50 rounded-xl border border-gray-100 flex-1 flex items-center justify-center">
            No upcoming sessions.
          </div>
        ) : (
          upcomingSessions.map((session) => (
            <div
              key={session.id}
              className="bg-[#FAFAFA] rounded-2xl p-5 border border-gray-100 flex flex-col gap-1.5"
            >
              <h3 className="text-[15px] font-semibold text-[#374151]">
                {session.title || session.lessonTitle}
              </h3>
              <p className="text-[14px] text-[#0E3128] mb-2">{session.tutorName}</p>
              <div className="flex items-center gap-2 text-[13px] text-[#6B7280] mb-3">
                <Calendar size={14} strokeWidth={2.5} />
                <span>{format(new Date(session.startsAt), "MMM d, h:mm a")}</span>
              </div>
              <button className="text-[14px] font-medium text-[#F97316] flex items-center gap-1 w-fit hover:opacity-80 transition-opacity">
                View Details <ArrowRight size={16} />
              </button>
            </div>
          ))
        )}
      </div>

      <button className="w-full mt-6 flex items-center justify-center gap-2 text-[14px] font-medium text-[#0E3128] hover:opacity-80 transition-opacity">
        View all lesson <ArrowRight size={16} />
      </button>
    </div>
  );
}
