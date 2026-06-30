// components/TeacherDashboard/dashboard/RevenueChart.tsx

import type { RevenuePoint } from "@/redux/features/TeacherDashApi/Dashboard/dashboardTypes";

interface RevenueChartProps {
  data: RevenuePoint[];
  period?: string;
}

const CHART_HEIGHT = 160;

function buildYScale(maxAmount: number): {
  labels: string[];
  values: number[];
} {
  // If all data is 0, show a default scale
  if (maxAmount === 0) {
    return {
      labels: ["€400", "€300", "€200", "€100", "€0"],
      values: [400, 300, 200, 100, 0],
    };
  }

  // Round up to a nice ceiling
  const ceiling = Math.ceil(maxAmount / 100) * 100;
  const step = Math.ceil(ceiling / 4 / 50) * 50;
  const values: number[] = [];
  for (let i = 4; i >= 0; i--) {
    values.push(Math.round(step * i));
  }
  // Ensure 0 is always the last value and max is at top
  values[0] = ceiling;
  values[4] = 0;

  const labels = values.map((v) =>
    v >= 1000 ? `€${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : `€${v}`,
  );

  return { labels, values };
}

export default function RevenueChart({ data, period }: RevenueChartProps) {
  if (!data || data.length === 0) {
    return (
      <div
        className="flex items-center justify-center text-gray-400 text-sm mt-4"
        style={{ height: CHART_HEIGHT }}
      >
        No revenue data available
      </div>
    );
  }

  const dataMax = Math.max(...data.map((d) => d.amount));
  const { labels: Y_LABELS, values: Y_VALUES } = buildYScale(dataMax);

  const Y_MAX = Y_VALUES[0];
  const Y_MIN = 0;

  const points = data.map((d, i) => {
    const xPct = data.length > 1 ? (i / (data.length - 1)) * 100 : 50;
    // If all values are 0, render flat line at the bottom
    const yPx =
      Y_MAX === Y_MIN
        ? CHART_HEIGHT
        : CHART_HEIGHT - ((d.amount - Y_MIN) / (Y_MAX - Y_MIN)) * CHART_HEIGHT;
    return { xPct, yPx, ...d };
  });

  const toCoord = (p: { xPct: number; yPx: number }) => `${p.xPct},${p.yPx}`;

  const linePoints = points.map(toCoord).join(" ");
  const areaPoints = [
    `0,${CHART_HEIGHT}`,
    ...points.map(toCoord),
    `100,${CHART_HEIGHT}`,
  ].join(" ");

  const total = data.reduce((sum, d) => sum + d.amount, 0);
  const formattedTotal = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(total);

  return (
    <div className="mt-3 sm:mt-4">
      {period && (
        <p className="text-[11px] sm:text-[12px] text-gray-400 mb-2">
          {period}
        </p>
      )}

      <div className="flex gap-2 sm:gap-3">
        {/* Y-axis */}
        <div
          className="flex flex-col justify-between text-[10px] sm:text-[11px] text-gray-400 text-right shrink-0 w-8 sm:w-10"
          style={{ height: CHART_HEIGHT }}
        >
          {Y_LABELS.map((label) => (
            <span key={label} className="leading-none">
              {label}
            </span>
          ))}
        </div>

        {/* Chart area */}
        <div className="flex-1 relative" style={{ height: CHART_HEIGHT }}>
          {/* Grid lines */}
          {Y_VALUES.map((val) => {
            const topPct =
              Y_MAX === Y_MIN
                ? val === 0
                  ? 100
                  : 0
                : 100 - ((val - Y_MIN) / (Y_MAX - Y_MIN)) * 100;
            return (
              <div
                key={val}
                className="absolute w-full border-t border-gray-100"
                style={{ top: `${topPct}%` }}
              />
            );
          })}

          {/* SVG line + area */}
          <svg
            className="absolute inset-0 w-full"
            viewBox={`0 0 100 ${CHART_HEIGHT}`}
            preserveAspectRatio="none"
            style={{ height: CHART_HEIGHT }}
          >
            <defs>
              <linearGradient id="revenueAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F97316" stopOpacity="0.2" />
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

          {/* Interactive dots with tooltips */}
          {points.map((p, i) => (
            <div
              key={i}
              className="absolute group"
              style={{
                left: `${p.xPct}%`,
                top: p.yPx,
                transform: "translate(-50%, -50%)",
              }}
            >
              {/* Tooltip */}
              <div className="absolute bottom-full mb-1.5 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] rounded px-1.5 py-0.5 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                {p.month}: €{p.amount.toLocaleString()}
              </div>
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  backgroundColor: p.amount > 0 ? "#F97316" : "#D1D5DB",
                  border: "2px solid white",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.15)",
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

      {/* Total */}
      {total > 0 && (
        <p className="text-[12px] text-gray-500 mt-2 pl-10 sm:pl-12">
          Total:{" "}
          <span className="font-semibold text-gray-700">{formattedTotal}</span>
        </p>
      )}
    </div>
  );
}
