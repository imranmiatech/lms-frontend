// components/TeacherDashboard/dashboard/WeeklyLessonsChart.tsx

import type { WeeklyLesson } from "@/redux/features/TeacherDashApi/Dashboard/dashboardTypes";

interface WeeklyLessonsChartProps {
  data: WeeklyLesson[];
}

const Y_LABELS = [8, 6, 4, 2, 0];
const FALLBACK_MAX = 8;
const BAR_WIDTH = 10;
const CHART_HEIGHT = 160;

export default function WeeklyLessonsChart({ data }: WeeklyLessonsChartProps) {
  if (!data || data.length === 0) {
    return (
      <div
        className="flex items-center justify-center text-gray-400 text-sm"
        style={{ height: CHART_HEIGHT }}
      >
        No lesson data available
      </div>
    );
  }

  const maxVal = Math.max(...data.map((d) => d.total), FALLBACK_MAX);

  return (
    <div className="flex flex-col">
      <div className="flex gap-2">
        {/* Y-axis labels */}
        <div
          className="flex flex-col justify-between text-[10px] text-gray-400 text-right shrink-0 w-4"
          style={{ height: CHART_HEIGHT }}
        >
          {Y_LABELS.map((v) => (
            <span key={v} className="leading-none">
              {v}
            </span>
          ))}
        </div>

        {/* Chart area */}
        <div className="flex-1 relative" style={{ height: CHART_HEIGHT }}>
          {/* Grid lines */}
          {Y_LABELS.map((_, i) => (
            <div
              key={i}
              className="absolute w-full border-t border-gray-100"
              style={{ top: `${(i / (Y_LABELS.length - 1)) * 100}%` }}
            />
          ))}

          {/* Bars */}
          <div className="absolute inset-0 flex items-end justify-around">
            {data.map((d) => {
              const groupH =
                maxVal > 0 ? Math.round((d.group / maxVal) * CHART_HEIGHT) : 0;
              const privateH =
                maxVal > 0
                  ? Math.round((d.private / maxVal) * CHART_HEIGHT)
                  : 0;
              const totalH = groupH + privateH;
              const hasData = d.total > 0;

              return (
                <div
                  key={d.day}
                  className="flex flex-col items-center justify-end group relative"
                  style={{ height: CHART_HEIGHT }}
                >
                  {/* Tooltip */}
                  {hasData && (
                    <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] rounded px-1.5 py-0.5 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                      {d.total} lesson{d.total !== 1 ? "s" : ""}
                    </div>
                  )}

                  <div
                    className="flex flex-col overflow-hidden rounded-t-sm"
                    style={{
                      width: BAR_WIDTH,
                      height: hasData ? totalH : 2,
                      backgroundColor: hasData ? "transparent" : "#E5E7EB",
                    }}
                  >
                    {hasData && (
                      <>
                        {/* Private portion (top, darker indigo) */}
                        {privateH > 0 && (
                          <div
                            style={{
                              height: privateH,
                              backgroundColor: "#6366F1",
                              flexShrink: 0,
                            }}
                          />
                        )}
                        {/* Group portion (bottom, light indigo) */}
                        {groupH > 0 && (
                          <div
                            style={{
                              height: groupH,
                              backgroundColor: "#C7C9F5",
                              flexShrink: 0,
                            }}
                          />
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* X-axis day labels */}
      <div className="flex justify-around pl-6 mt-1.5">
        {data.map((d) => (
          <span
            key={d.day}
            className="text-[9px] sm:text-[10px] text-gray-400 text-center"
            style={{ width: BAR_WIDTH }}
          >
            {d.day}
          </span>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 pl-1">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#6366F1]" />
          <span className="text-[11px] sm:text-[12px] text-gray-500">
            Private
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#C7C9F5]" />
          <span className="text-[11px] sm:text-[12px] text-gray-500">
            Group
          </span>
        </div>
      </div>
    </div>
  );
}
