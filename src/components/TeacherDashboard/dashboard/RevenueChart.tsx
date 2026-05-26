import { RevenuePoint } from "@/data/teacherDashboardData";

interface RevenueChartProps {
  data: RevenuePoint[];
}

const Y_LABELS = ["$14k", "$11k", "$7k", "$4k", "$0k"];
const Y_VALUES = [14000, 11000, 7000, 4000, 0];

export default function RevenueChart({ data }: RevenueChartProps) {
  const CHART_HEIGHT = 160;
  const Y_MAX = 14000;
  const Y_MIN = 0;

  const points = data.map((d, i) => {
    // xPct: percentage position left→right (0–100)
    const xPct = (i / (data.length - 1)) * 100;
    // yPx: pixel position top→bottom within CHART_HEIGHT
    const yPx =
      CHART_HEIGHT - ((d.value - Y_MIN) / (Y_MAX - Y_MIN)) * CHART_HEIGHT;
    return { xPct, yPx, ...d };
  });

  const toCoord = (p: { xPct: number; yPx: number }) => `${p.xPct},${p.yPx}`;

  const linePoints = points.map(toCoord).join(" ");
  const areaPoints = [
    `0,${CHART_HEIGHT}`,
    ...points.map(toCoord),
    `100,${CHART_HEIGHT}`,
  ].join(" ");

  return (
    <div className="mt-3 sm:mt-4">
      <div className="flex gap-2 sm:gap-3">
        {/* Y-axis labels */}
        <div
          className="flex flex-col justify-between text-[10px] sm:text-[11px] text-gray-400 text-right shrink-0 w-8 sm:w-9"
          style={{ height: CHART_HEIGHT }}
        >
          {Y_LABELS.map((label) => (
            <span key={label} className="leading-none">
              {label}
            </span>
          ))}
        </div>

        {/* Chart area — position:relative so both SVGs stack */}
        <div className="flex-1 relative" style={{ height: CHART_HEIGHT }}>
          {/* Grid lines */}
          {Y_VALUES.map((val) => {
            const topPct = 100 - ((val - Y_MIN) / (Y_MAX - Y_MIN)) * 100;
            return (
              <div
                key={val}
                className="absolute w-full border-t border-gray-100"
                style={{ top: `${topPct}%` }}
              />
            );
          })}

          {/* SVG 1: area fill + line — preserveAspectRatio none so it fills width */}
          <svg
            className="absolute inset-0 w-full"
            viewBox={`0 0 100 ${CHART_HEIGHT}`}
            preserveAspectRatio="none"
            style={{ height: CHART_HEIGHT }}
          >
            <defs>
              <linearGradient id="revenueAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F97316" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#F97316" stopOpacity="0.01" />
              </linearGradient>
            </defs>
            <polygon points={areaPoints} fill="url(#revenueAreaGrad)" />
            <polyline
              points={linePoints}
              fill="none"
              stroke="#F97316"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/*
            SVG 2: dots only — uses % positions via CSS left/top on absolutely
            placed tiny divs so they are ALWAYS perfect circles, never stretched.
          */}
          {points.map((p, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                left: `${p.xPct}%`,
                top: p.yPx,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  backgroundColor: "#1C2B28",
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* X-axis month labels */}
      <div className="flex justify-between mt-2 pl-10 sm:pl-12">
        {data.map((d) => (
          <span
            key={d.month}
            className="text-[10px] sm:text-[11px] text-gray-400"
          >
            {d.month}
          </span>
        ))}
      </div>
    </div>
  );
}
