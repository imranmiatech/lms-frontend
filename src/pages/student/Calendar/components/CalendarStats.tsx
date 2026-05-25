interface StatData {
  title: string;
  value: string;
  subtitle: string;
}

export default function CalendarStats() {
  const stats: StatData[] = [
    { title: "This Week", value: "4", subtitle: "/Lessons scheduled" },
    { title: "This Month", value: "12", subtitle: "/Lessons scheduled" },
    { title: "Total Hours", value: "28h", subtitle: "/This month" },
    { title: "Next Lesson", value: "3 pm", subtitle: "/Today" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between"
        >
          <h3 className="text-[17px] font-medium text-[#374151] mb-6">
            {stat.title}
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-[32px] font-semibold text-[#111827] leading-none">
              {stat.value}
            </span>
            <span className="text-[14px] text-[#6B7280]">{stat.subtitle}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
