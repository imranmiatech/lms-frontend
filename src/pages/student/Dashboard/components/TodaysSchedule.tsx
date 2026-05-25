import React from "react";

export default function TodaysSchedule() {
  const schedules = [
    {
      time: "3:00 pm",
      title: "JavaScript Advanced Concepts",
      mentor: "David Chen",
      status: "Up comming",
    },
    {
      time: "5:00 pm",
      title: "Spanish Conversation",
      mentor: "Emma Wilson",
      status: "Up comming",
    },
  ];

  return (
    <div className="w-full">
      <h2 className="text-[22px] font-semibold text-[#111827] mb-5">
        Todays Schedule
      </h2>

      <div className="flex flex-col gap-4">
        {schedules.map((schedule, index) => (
          <div
            key={index}
            className="bg-[#F3F4F6] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
              {/* Time */}
              <div className="text-[#EC8936] font-semibold text-[16px] sm:text-[18px] min-w-[70px]">
                {schedule.time}
              </div>

              {/* Details */}
              <div className="flex flex-col">
                <h3 className="text-[#2F343A] font-semibold text-[16px] sm:text-[18px] mb-1 leading-tight">
                  {schedule.title}
                </h3>
                <p className="text-[#4B5563] text-[14px] sm:text-base">
                  with{" "}
                  <span className="text-[#115E59] font-medium">
                    {schedule.mentor}
                  </span>
                </p>
              </div>
            </div>

            {/* Badge */}
            <div className="bg-[#FFF9ED] text-[#DB940C] px-3 py-1 rounded-full text-[12px] font-medium whitespace-nowrap self-start sm:self-auto">
              {schedule.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
