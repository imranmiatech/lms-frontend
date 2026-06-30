import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";
import {
  RevenueOverview,
  UserJoining,
} from "@/redux/features/admin/Dashboard/dashboardCardChartType";

interface RevenueUserJoiningChartProps {
  revenueOverview?: RevenueOverview;
  userJoining?: UserJoining;
  isLoading?: boolean;
}

const RevenueUserJoiningChart: React.FC<RevenueUserJoiningChartProps> = ({
  revenueOverview,
  userJoining,
  isLoading,
}) => {
  // Fallback default data matching the original design
  const defaultRevenueData = [
    { month: "Jan", revenue: 8500 },
    { month: "Feb", revenue: 9600 },
    { month: "Mar", revenue: 8000 },
    { month: "Apr", revenue: 12000 },
    { month: "May", revenue: 11000 },
    { month: "Jun", revenue: 13200 },
  ];

  const defaultUserJoiningData = [
    { month: "Jan", teacher: 13, student: 9 },
    { month: "Feb", teacher: 7, student: 22 },
    { month: "Mar", teacher: 10, student: 12 },
    { month: "Apr", teacher: 19, student: 18 },
    { month: "May", teacher: 14, student: 15 },
    { month: "Jun", teacher: 7, student: 7 },
  ];

  const revenueData = revenueOverview?.data || defaultRevenueData;
  const userJoiningData = userJoining?.data || defaultUserJoiningData;

  const totalRevenueText = revenueOverview
    ? `€${revenueOverview.total.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`
    : "€89,840";

  const revenuePeriodText = revenueOverview
    ? `Monthly earnings, ${revenueOverview.period}`
    : "Monthly earnings, Jan–Jun 2026";

  const userJoiningPeriodText = userJoining
    ? `Monthly signups, ${userJoining.period}`
    : "Monthly signups, Jan–Jun 2026";

  // Dynamic calculations for Revenue Y-Axis
  const maxRevenue = revenueOverview?.data?.length
    ? Math.max(...revenueOverview.data.map((d) => d.revenue))
    : 14000;

  let yAxisMax = 14000;
  let yAxisTicks = [0, 4000, 7000, 11000, 14000];
  let revenueTickFormatter = (value: number) => `€${value / 1000}k`;

  if (maxRevenue <= 500) {
    yAxisMax = 500;
    yAxisTicks = [0, 125, 250, 375, 500];
    revenueTickFormatter = (value: number) => `€${value}`;
  } else if (maxRevenue <= 2000) {
    yAxisMax = 2000;
    yAxisTicks = [0, 500, 1000, 1500, 2000];
    revenueTickFormatter = (value: number) => `€${value}`;
  } else if (maxRevenue <= 5000) {
    yAxisMax = 5000;
    yAxisTicks = [0, 1250, 2500, 3750, 5000];
    revenueTickFormatter = (value: number) => `€${value}`;
  } else if (maxRevenue <= 10000) {
    yAxisMax = 10000;
    yAxisTicks = [0, 2500, 5000, 7500, 10000];
    revenueTickFormatter = (value: number) => `€${(value / 1000).toFixed(1)}k`;
  } else {
    const kMax = Math.ceil((maxRevenue * 1.1) / 1000) * 1000;
    yAxisMax = kMax;
    const step = kMax / 4;
    yAxisTicks = [0, step, step * 2, step * 3, kMax];
    revenueTickFormatter = (value: number) => `€${value / 1000}k`;
  }

  // Dynamic calculations for User Joining Y-Axis
  const maxStackHeight = userJoining?.data?.length
    ? Math.max(...userJoining.data.map((d) => d.teacher + d.student))
    : 60;

  let userMax = 60;
  let userTicks = [0, 15, 30, 45, 60];

  if (maxStackHeight <= 10) {
    userMax = 10;
    userTicks = [0, 2.5, 5, 7.5, 10];
  } else if (maxStackHeight <= 20) {
    userMax = 20;
    userTicks = [0, 5, 10, 15, 20];
  } else if (maxStackHeight <= 40) {
    userMax = 40;
    userTicks = [0, 10, 20, 30, 40];
  } else {
    const roundedMax = Math.ceil((maxStackHeight * 1.1) / 10) * 10;
    userMax = roundedMax;
    const step = roundedMax / 4;
    userTicks = [0, step, step * 2, step * 3, roundedMax];
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 w-full mt-6">
        {/* Revenue Overview Skeleton */}
        <div className="lg:col-span-3 bg-white border border-[#F2F4F7] rounded-[12px] p-5 sm:p-6 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] animate-pulse">
          <div className="flex items-center justify-between mb-8">
            <div className="space-y-2">
              <div className="h-5 bg-gray-200 rounded w-36" />
              <div className="h-3 bg-gray-100 rounded w-48" />
            </div>
            <div className="h-7 bg-gray-200 rounded w-24" />
          </div>
          <div className="w-full h-[240px] bg-gray-50 rounded-[8px] flex items-end p-4 gap-4 justify-around">
            <div className="h-[20%] bg-gray-200 rounded w-full max-w-[40px]" />
            <div className="h-[35%] bg-gray-200 rounded w-full max-w-[40px]" />
            <div className="h-[55%] bg-gray-200 rounded w-full max-w-[40px]" />
            <div className="h-[45%] bg-gray-200 rounded w-full max-w-[40px]" />
            <div className="h-[75%] bg-gray-200 rounded w-full max-w-[40px]" />
            <div className="h-[90%] bg-gray-200 rounded w-full max-w-[40px]" />
          </div>
        </div>

        {/* User Joining Skeleton */}
        <div className="lg:col-span-2 bg-white border border-[#F2F4F7] rounded-[12px] p-5 sm:p-6 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] animate-pulse">
          <div className="flex items-center justify-between mb-8">
            <div className="h-5 bg-gray-200 rounded w-28" />
            <div className="flex items-center gap-3">
              <div className="h-4 bg-gray-100 rounded w-14" />
              <div className="h-4 bg-gray-100 rounded w-14" />
            </div>
          </div>
          <div className="w-full h-[240px] bg-gray-50 rounded-[8px] flex items-end p-4 gap-4 justify-around">
            <div className="h-[40%] bg-gray-200 rounded w-full max-w-[32px]" />
            <div className="h-[60%] bg-gray-200 rounded w-full max-w-[32px]" />
            <div className="h-[30%] bg-gray-200 rounded w-full max-w-[32px]" />
            <div className="h-[70%] bg-gray-200 rounded w-full max-w-[32px]" />
            <div className="h-[50%] bg-gray-200 rounded w-full max-w-[32px]" />
            <div className="h-[80%] bg-gray-200 rounded w-full max-w-[32px]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 w-full mt-6">
      {/* Revenue Overview Card */}
      <div className="lg:col-span-3 bg-white border border-[#F2F4F7] rounded-[12px] p-5 sm:p-6 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-[#101828] font-sans">
              Revenue Overview
            </h3>
            <p className="text-xs sm:text-sm text-[#475467] font-sans">
              {revenuePeriodText}
            </p>
          </div>
          <div className="text-lg sm:text-xl font-bold text-[#101828] font-sans">
            {totalRevenueText}
          </div>
        </div>

        {/* Chart Container */}
        <div className="w-full h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={revenueData}
              margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
            >
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#079455" stopOpacity={0.08} />
                  <stop offset="95%" stopColor="#079455" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#F2F4F7"
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#475467", fontSize: 12, fontWeight: 500 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#475467", fontSize: 12, fontWeight: 500 }}
                tickFormatter={revenueTickFormatter}
                domain={[0, yAxisMax]}
                ticks={yAxisTicks}
                dx={-5}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFF",
                  border: "1px solid #F2F4F7",
                  borderRadius: "8px",
                  boxShadow:
                    "0px 4px 6px -2px rgba(16, 24, 40, 0.03), 0px 12px 16px -4px rgba(16, 24, 40, 0.08)",
                }}
                formatter={(value: any) => [
                  `€${value.toLocaleString()}`,
                  "Revenue",
                ]}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#079455"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#revenueGradient)"
                dot={{ r: 4, fill: "#0B251E", strokeWidth: 0 }}
                activeDot={{
                  r: 6,
                  fill: "#079455",
                  strokeWidth: 2,
                  stroke: "#FFF",
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* User Joining Card */}
      <div className="lg:col-span-2 bg-white border border-[#F2F4F7] rounded-[12px] p-5 sm:p-6 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-[#101828] font-sans">
              User Joining
            </h3>
            <p className="text-[11px] text-[#475467] font-sans mt-0.5">
              {userJoiningPeriodText}
            </p>
          </div>
          {/* Custom Legend */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E27E36]" />
              <span className="text-xs sm:text-sm text-[#475467] font-medium font-sans">
                Teacher
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D1E9FF]" />
              <span className="text-xs sm:text-sm text-[#475467] font-medium font-sans">
                Student
              </span>
            </div>
          </div>
        </div>

        {/* Chart Container */}
        <div className="w-full h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={userJoiningData}
              margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
              barGap={0}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#F2F4F7"
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#475467", fontSize: 12, fontWeight: 500 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#475467", fontSize: 12, fontWeight: 500 }}
                domain={[0, userMax]}
                ticks={userTicks}
                dx={-5}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFF",
                  border: "1px solid #F2F4F7",
                  borderRadius: "8px",
                  boxShadow:
                    "0px 4px 6px -2px rgba(16, 24, 40, 0.03), 0px 12px 16px -4px rgba(16, 24, 40, 0.08)",
                }}
              />
              <Bar
                dataKey="teacher"
                stackId="a"
                fill="#E27E36"
                barSize={16}
              />
              <Bar
                dataKey="student"
                stackId="a"
                fill="#D1E9FF"
                barSize={16}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RevenueUserJoiningChart;
