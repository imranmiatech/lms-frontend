import { WeeklyData } from "@/data/teacherDashboardData";

interface WeeklyLessonsChartProps {
  data: WeeklyData[];
}

const MAX_VALUE = 8;

export default function WeeklyLessonsChart({ data }: WeeklyLessonsChartProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-end gap-2 flex-1">
        {data.map((d) => {
          const totalHeight = 160;
          const privateH = Math.round((d.private / MAX_VALUE) * totalHeight);
          const groupH = Math.round((d.group / MAX_VALUE) * totalHeight);

          return (
            <div
              key={d.day}
              className="flex flex-col items-center gap-1 flex-1"
            >
              <div
                className="flex items-end gap-0.5 w-full justify-center"
                style={{ height: totalHeight }}
              >
                <div
                  className="w-[10px] rounded-t-sm bg-[#6366F1]"
                  style={{ height: privateH }}
                ></div>
                <div
                  className="w-[10px] rounded-t-sm bg-[#C4C6F5]"
                  style={{ height: groupH }}
                ></div>
              </div>
              <span className="text-[10px] text-gray-400">{d.day}</span>
            </div>
          );
        })}
      </div>

      {/* Y-axis labels */}
      <div className="flex items-center gap-4 mt-4">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#6366F1]"></div>
          <span className="text-[11px] text-gray-500">Private</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#C4C6F5]"></div>
          <span className="text-[11px] text-gray-500">Group</span>
        </div>
      </div>
    </div>
  );
}
