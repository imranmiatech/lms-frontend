export default function TodaysSchedule() {
  const schedules = [
    {
      time: "3:00 pm",
      title: "JavaScript Advanced Concepts",
      mentor: "David Chen",
      status: "Upcoming",
    },
    {
      time: "5:00 pm",
      title: "Spanish Conversation",
      mentor: "Emma Wilson",
      status: "Upcoming",
    },
  ];

  return (
    <div className="w-full">
      <h2 className="text-[22px] font-semibold text-[#111827] mb-5">
        Today's Schedule
      </h2>

      <div className="flex flex-col gap-4">
        {schedules.map((schedule, index) => (
          <div
            key={index}
            className="bg-[#F3F4F6] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 w-full">
              {/* Header on Mobile (Time + Badge), Time on Desktop */}
              <div className="flex justify-between items-center w-full sm:w-auto shrink-0">
                <div className="text-[#EC8936] font-semibold text-[15px] sm:text-[16px] md:text-[18px] min-w-[70px]">
                  {schedule.time}
                </div>
                {/* Badge on Mobile ONLY */}
                <div className="bg-[#FFF9ED] text-[#DB940C] px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap sm:hidden">
                  {schedule.status}
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-col">
                <h3 className="text-[#2F343A] font-semibold text-[15px] sm:text-[16px] md:text-[18px] mb-1 leading-tight">
                  {schedule.title}
                </h3>
                <p className="text-[#4B5563] text-[13px] sm:text-[14px] md:text-base">
                  with{" "}
                  <span className="text-[#115E59] font-medium">
                    {schedule.mentor}
                  </span>
                </p>
              </div>
            </div>

            {/* Badge on Desktop ONLY */}
            <div className="hidden sm:block bg-[#FFF9ED] text-[#DB940C] px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap shrink-0">
              {schedule.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
