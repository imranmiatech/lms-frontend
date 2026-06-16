import { useGetStudentDashboardLearningProgressQuery } from "@/redux/features/studentDashboard/dashboard/dashboardApi";

export default function LearningProgress() {
  const { data: progressDataResponse, isLoading } = useGetStudentDashboardLearningProgressQuery();
  const progressData = progressDataResponse?.data || [];

  return (
    <div className="w-full h-full flex flex-col">
      <h2 className="text-[22px] font-semibold text-[#111827] mb-6">
        Learning Progress
      </h2>

      <div className="flex flex-col gap-6 flex-1">
        {isLoading ? (
          <div className="w-full h-full min-h-[100px] flex items-center justify-center text-gray-400">Loading progress...</div>
        ) : progressData.length === 0 ? (
          <div className="w-full p-6 text-center text-gray-500 bg-gray-50 rounded-xl border border-gray-100 h-full flex items-center justify-center">
            No active courses.
          </div>
        ) : (
          progressData.map((item, index) => (
            <div key={item.courseId || index} className="flex flex-col gap-2">
              {/* Title and Percentage */}
              <div className="flex justify-between items-center">
                <span className="text-[#111827] font-medium text-[15px]">
                  {item.courseTitle}
                </span>
                <span className="text-[#6B7280] text-[14px]">
                  {item.percentage}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-[#E5E7EB] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-in-out"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundImage:
                      "linear-gradient(to right, #0E3128, #185D4B)",
                  }}
                ></div>
              </div>

              {/* Lessons count */}
              <span className="text-[#6B7280] text-[13px]">{item.completedLessons}/{item.totalLessons} lessons</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
