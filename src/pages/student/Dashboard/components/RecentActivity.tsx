import { Video, Star, Calendar, Users, Activity } from "lucide-react";
import { useGetStudentDashboardRecentActivityQuery } from "@/redux/features/studentDashboard/dashboard/dashboardApi";

const getActivityIcon = (type: string) => {
  switch (type) {
    case "JOINED_GROUP_CLASS":
      return { icon: <Users size={18} className="text-[#8B5CF6]" />, bg: "bg-[#F3E8FF]" };
    case "REVIEW":
      return { icon: <Star size={18} className="text-[#EAB308]" />, bg: "bg-[#FEF9C3]" };
    case "LESSON_COMPLETED":
      return { icon: <Video size={18} className="text-[#10B981]" />, bg: "bg-[#D1FAE5]" };
    case "LESSON_BOOKED":
      return { icon: <Calendar size={18} className="text-[#3B82F6]" />, bg: "bg-[#DBEAFE]" };
    default:
      return { icon: <Activity size={18} className="text-[#6B7280]" />, bg: "bg-[#F3F4F6]" };
  }
};

export default function RecentActivity() {
  const { data: activityResponse, isLoading } = useGetStudentDashboardRecentActivityQuery();
  const activities = activityResponse?.data || [];

  return (
    <div className="w-full">
      <h2 className="text-[22px] font-semibold text-[#111827] mb-5">
        Recent Activity
      </h2>

      <div className="flex flex-col gap-3">
        {isLoading ? (
          <div className="w-full py-8 flex items-center justify-center text-gray-400">Loading activities...</div>
        ) : activities.length === 0 ? (
          <div className="w-full p-6 text-center text-gray-500 bg-gray-50 rounded-xl border border-gray-100">
            No recent activities found.
          </div>
        ) : (
          activities.map((activity) => {
            const style = getActivityIcon(activity.type);
            return (
              <div
                key={activity.id}
                className="bg-[#F8F9FA] hover:bg-[#F3F4F6] transition-colors rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
              >
                <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto min-w-0">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${style.bg}`}
                  >
                    {style.icon}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[#111827] font-semibold text-[14px] sm:text-[14.5px] truncate">
                      {activity.title}
                    </span>
                    {activity.description && (
                      <span className="text-[#6B7280] text-[13px] sm:text-[13.5px] mt-0.5 truncate">
                        {activity.description}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-[#6B7280] text-[12px] sm:text-[13px] self-end sm:self-auto shrink-0 whitespace-nowrap">
                  {activity.timeAgo}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
