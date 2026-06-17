import { BookOpen, CircleDollarSign } from "lucide-react";

export default function PaymentStats() {
  const stats = [
    {
      title: "Total Spent",
      value: "$1,842.50",
      subtitle: "58 payments",
      iconBg: "bg-[#10B981]",
      textColor: "text-[#10B981]",
      icon: <CircleDollarSign size={24} color="white" strokeWidth={2} />,
    },
    {
      title: "Total Courses",
      value: "8",
      subtitle: "Enrolled this month",
      iconBg: "bg-[#8B5CF6]",
      textColor: "text-[#8B5CF6]",
      icon: <BookOpen size={24} color="white" strokeWidth={2} />,
    },
    {
      title: "This month",
      value: "$257.50",
      subtitle: "8 payments",
      iconBg: "bg-[#F97316]",
      textColor: "text-[#F97316]",
      icon: <CircleDollarSign size={24} color="white" strokeWidth={2} />,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-xl p-5 sm:p-6 border border-gray-100 shadow-sm flex flex-col gap-3 sm:gap-4"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div
              className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center ${stat.iconBg}`}
            >
              {stat.icon}
            </div>
            <span className="text-[15px] sm:text-[18px] font-medium text-[#111827]">
              {stat.title}
            </span>
          </div>

          <div>
            <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] font-semibold text-[#374151] mb-1 leading-none truncate">
              {stat.value}
            </h3>
            <p
              className={`text-[13px] sm:text-[14px] font-medium ${stat.textColor}`}
            >
              {stat.subtitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}


