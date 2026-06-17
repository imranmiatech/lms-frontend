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

const RevenueUserJoiningChart = () => {
  // Data for Revenue Overview (left chart)
  const revenueData = [
    { month: "Jan", revenue: 8500 },
    { month: "Feb", revenue: 9600 },
    { month: "Mar", revenue: 8000 },
    { month: "Apr", revenue: 12000 },
    { month: "May", revenue: 11000 },
    { month: "Jun", revenue: 13200 },
  ];

  // Data for User Joining (right chart)
  const userJoiningData = [
    { month: "Jan", teacher: 13, student: 9 },
    { month: "Feb", teacher: 7, student: 22 },
    { month: "Mar", teacher: 10, student: 12 },
    { month: "Apr", teacher: 19, student: 18 },
    { month: "May", teacher: 14, student: 15 },
    { month: "Jun", teacher: 7, student: 7 },
  ];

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
              Monthly earnings, Jan–Jun 2024
            </p>
          </div>
          <div className="text-lg sm:text-xl font-bold text-[#101828] font-sans">
            $89,840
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
                tickFormatter={(value) => `$${value / 1000}k`}
                domain={[0, 14000]}
                ticks={[0, 4000, 7000, 11000, 14000]}
                dx={-5}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFF",
                  border: "1px solid #F2F4F7",
                  borderRadius: "8px",
                  boxShadow: "0px 4px 6px -2px rgba(16, 24, 40, 0.03), 0px 12px 16px -4px rgba(16, 24, 40, 0.08)",
                }}
                formatter={(value: any) => [`$${value.toLocaleString()}`, "Revenue"]}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#079455"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#revenueGradient)"
                dot={{ r: 4, fill: "#0B251E", strokeWidth: 0 }}
                activeDot={{ r: 6, fill: "#079455", strokeWidth: 2, stroke: "#FFF" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* User Joining Card */}
      <div className="lg:col-span-2 bg-white border border-[#F2F4F7] rounded-[12px] p-5 sm:p-6 shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-[#101828] font-sans">
            User Joining
          </h3>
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
                domain={[0, 60]}
                ticks={[0, 15, 30, 45, 60]}
                dx={-5}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#FFF",
                  border: "1px solid #F2F4F7",
                  borderRadius: "8px",
                  boxShadow: "0px 4px 6px -2px rgba(16, 24, 40, 0.03), 0px 12px 16px -4px rgba(16, 24, 40, 0.08)",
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
