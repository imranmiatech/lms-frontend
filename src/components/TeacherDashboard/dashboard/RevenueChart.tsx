import { RevenuePoint } from "@/data/teacherDashboardData";

interface RevenueChartProps {
  data: RevenuePoint[];
}

export default function RevenueChart({ data }: RevenueChartProps) {
  const maxVal = Math.max(...data.map((d) => d.value));
  const minVal = 0;
  const range = maxVal - minVal;
  const chartHeight = 160;

  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = chartHeight - ((d.value - minVal) / range) * chartHeight;
    return { x, y, ...d };
  });

  const polylinePoints = points.map((p) => `${p.x}%,${p.y}`).join(" ");

  const yLabels = ["$14k", "$11k", "$7k", "$4k", "$0k"];

  return (
    <div className="mt-4">
      <div className="flex gap-3">
        {/* Y-axis */}
        <div
          className="flex flex-col justify-between text-[10px] text-gray-400 text-right w-8 shrink-0"
          style={{ height: chartHeight }}
        >
          {yLabels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>

        {/* Chart area */}
        <div className="flex-1 relative" style={{ height: chartHeight }}>
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((pct) => (
            <div
              key={pct}
              className="absolute w-full border-t border-gray-100"
              style={{ top: `${pct}%` }}
            />
          ))}

          {/* SVG line */}
          <svg
            className="absolute inset-0 w-full overflow-visible"
            height={chartHeight}
            viewBox={`0 0 100 ${chartHeight}`}
            preserveAspectRatio="none"
          >
            {/* Area fill */}
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F97316" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#F97316" stopOpacity="0.01" />
              </linearGradient>
            </defs>
            <polygon
              points={`0,${chartHeight} ${polylinePoints} 100,${chartHeight}`}
              fill="url(#revGrad)"
            />
            <polyline
              points={polylinePoints}
              fill="none"
              stroke="#F97316"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Dots */}
            {points.map((p, i) => (
              <circle key={i} cx={`${p.x}%`} cy={p.y} r="4" fill="#1B2E2B" />
            ))}
          </svg>
        </div>
      </div>

      {/* X-axis labels */}
      <div className="flex justify-between mt-2 pl-11">
        {data.map((d) => (
          <span key={d.month} className="text-[10px] text-gray-400">
            {d.month}
          </span>
        ))}
      </div>
    </div>
  );
}
