import { Video, Star, Calendar, Users } from "lucide-react";

export default function RecentActivity() {
  const activities = [
    {
      title: "Completed lesson",
      subtitle: "JavaScript Advanced Concepts",
      time: "2 hours ago",
      icon: <Video size={18} className="text-[#8B5CF6]" />,
      iconBg: "bg-[#F3E8FF]",
    },
    {
      title: "Left a review",
      subtitle: "David Chen - 5 stars",
      time: "3 hours ago",
      icon: <Star size={18} className="text-[#8B5CF6]" />,
      iconBg: "bg-[#F3E8FF]",
    },
    {
      title: "Booked lesson",
      subtitle: "Spanish Conversation with Emma Wilson",
      time: "1 day ago",
      icon: <Calendar size={18} className="text-[#8B5CF6]" />,
      iconBg: "bg-[#F3E8FF]",
    },
    {
      title: "Joined group class",
      subtitle: "Web Development Bootcamp",
      time: "2 days ago",
      icon: <Users size={18} className="text-[#8B5CF6]" />,
      iconBg: "bg-[#F3E8FF]",
    },
  ];

  return (
    <div className="w-full">
      <h2 className="text-[22px] font-semibold text-[#111827] mb-5">
        Recent Activity
      </h2>

      <div className="flex flex-col gap-3">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="bg-[#F8F9FA] hover:bg-[#F3F4F6] transition-colors rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4"
          >
            <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${activity.iconBg}`}
              >
                {activity.icon}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[#111827] font-semibold text-[14px] sm:text-[14.5px] truncate">
                  {activity.title}
                </span>
                <span className="text-[#6B7280] text-[13px] sm:text-[13.5px] mt-0.5 truncate">
                  {activity.subtitle}
                </span>
              </div>
            </div>
            <div className="text-[#6B7280] text-[12px] sm:text-[13px] self-end sm:self-auto shrink-0 whitespace-nowrap">
              {activity.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
