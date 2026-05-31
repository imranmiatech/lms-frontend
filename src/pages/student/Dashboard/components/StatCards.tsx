import { Card, CardContent } from "@/components/ui/card";
import { FileText, BookOpen, Clock } from "lucide-react";

export default function StatCards() {
  const stats = [
    {
      title: "Total Lesson",
      value: "24",
      subtitle: "/3 months",
      icon: <FileText size={20} className="text-blue-500" />,
      iconBg: "bg-blue-100",
    },
    {
      title: "Active Courses",
      value: "3",
      subtitle: "", // No subtitle in design
      icon: <BookOpen size={20} className="text-purple-500" />,
      iconBg: "bg-purple-100",
    },
    {
      title: "Learned",
      value: "36h",
      subtitle: "/Last 8 week",
      icon: <Clock size={20} className="text-green-600" />,
      iconBg: "bg-green-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className={`shadow-sm border-gray-100 rounded-2xl bg-white ${
            index === 2 ? "sm:col-span-2 lg:col-span-1" : ""
          }`}
        >
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-4 mb-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.iconBg}`}
              >
                {stat.icon}
              </div>
              <h3 className="font-semibold text-gray-700 text-[16px]">
                {stat.title}
              </h3>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-gray-900">
                {stat.value}
              </span>
              {stat.subtitle && (
                <span className="text-sm font-medium text-gray-400">
                  {stat.subtitle}
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
