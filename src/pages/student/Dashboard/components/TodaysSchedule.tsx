import { useGetStudentDashboardTodayScheduleQuery } from "@/redux/features/studentDashboard/dashboard/dashboardApi";

export default function TodaysSchedule() {
  const { data: scheduleData, isLoading } = useGetStudentDashboardTodayScheduleQuery();
  const schedules = scheduleData?.data || [];

  return (
    <div className="w-full h-full flex flex-col">
      <h2 className="text-[22px] font-semibold text-[#111827] mb-5">
        Today's Schedule
      </h2>

      <div className="flex flex-col gap-4 flex-1">
        {isLoading ? (
          <div className="w-full h-full min-h-[100px] flex items-center justify-center text-gray-400">Loading schedule...</div>
        ) : schedules.length === 0 ? (
          <div className="w-full p-6 text-center text-gray-500 bg-gray-50 rounded-xl border border-gray-100 h-full flex items-center justify-center">
            No schedule for today.
          </div>
        ) : (
          schedules.map((schedule, index) => (
            <div
              key={schedule.id || index}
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
                      {schedule.tutorName}
                    </span>
                  </p>
                </div>
              </div>

              {/* Badge on Desktop ONLY */}
              <div className="hidden sm:block bg-[#FFF9ED] text-[#DB940C] px-3 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap shrink-0 capitalize">
                {schedule.status}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
