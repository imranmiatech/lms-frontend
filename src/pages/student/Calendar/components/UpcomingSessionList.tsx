import { ArrowRight, Calendar } from "lucide-react";

export default function UpcomingSessionList() {
  const sessions = [
    {
      course: "JavaScript Advanced",
      mentor: "Michael Brown",
      date: "Tomorrow, 3:00 pm",
    },
    {
      course: "Spanish Conversation",
      mentor: "Emma Wilson",
      date: "May 22, 5:00 pm",
    },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm h-fit">
      <h2 className="text-[18px] font-semibold text-[#374151] mb-6">
        Upcoming Session
      </h2>

      <div className="flex flex-col gap-4">
        {sessions.map((session, index) => (
          <div
            key={index}
            className="bg-[#FAFAFA] rounded-2xl p-5 border border-gray-100 flex flex-col gap-1.5"
          >
            <h3 className="text-[15px] font-semibold text-[#374151]">
              {session.course}
            </h3>
            <p className="text-[14px] text-[#0E3128] mb-2">{session.mentor}</p>
            <div className="flex items-center gap-2 text-[13px] text-[#6B7280] mb-3">
              <Calendar size={14} strokeWidth={2.5} />
              <span>{session.date}</span>
            </div>
            <button className="text-[14px] font-medium text-[#F97316] flex items-center gap-1 w-fit hover:opacity-80 transition-opacity">
              View Details <ArrowRight size={16} />
            </button>
          </div>
        ))}
      </div>

      <button className="w-full mt-6 flex items-center justify-center gap-2 text-[14px] font-medium text-[#0E3128] hover:opacity-80 transition-opacity">
        View all lesson <ArrowRight size={16} />
      </button>
    </div>
  );
}
