import { useState, useEffect, useRef } from "react";
import { motion, Variants } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

interface StatCardProps {
  icon: string;
  iconBg: string;
  label: string;
  value: string;
  subLabel: string;
  subColor: string;
  shadowColor: string;
}

interface Transaction {
  id: string;
  name: string;
  email: string;
  avatar: string;
  amount: string;
  type: "Private" | "Group";
  date: string;
  status: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const REVENUE_DATA = [
  { month: "Jan", value: 7200 },
  { month: "Feb", value: 7800 },
  { month: "Mar", value: 9200 },
  { month: "Apr", value: 11000 },
  { month: "May", value: 10500 },
  { month: "Jun", value: 12800 },
];

const PIE_DATA = [
  { name: "Group", value: 35 },
  { name: "Private", value: 35 },
  { name: "Other", value: 30 },
];
const PIE_COLORS = ["#F59E0B", "#3B82F6", "#E5E7EB"];

const TRANSACTIONS: Transaction[] = [
  {
    id: "TXN001006",
    name: "Albert Flores",
    email: "georgia.young@example.com",
    avatar: "https://i.pravatar.cc/40?img=11",
    amount: "$94",
    type: "Private",
    date: "May 20, 2026",
    status: "Paid",
  },
  {
    id: "TXN001003",
    name: "Jacob Jones",
    email: "nathan.roberts@example.com",
    avatar: "https://i.pravatar.cc/40?img=12",
    amount: "$40",
    type: "Private",
    date: "Jun 1, 2026",
    status: "Paid",
  },
  {
    id: "TXN001010",
    name: "Floyd Miles",
    email: "debra.holt@example.com",
    avatar: "https://i.pravatar.cc/40?img=5",
    amount: "$120",
    type: "Group",
    date: "Jan 19, 2026",
    status: "Paid",
  },
  {
    id: "TXN001009",
    name: "Robert Fox",
    email: "sara.cruz@example.com",
    avatar: "https://i.pravatar.cc/40?img=15",
    amount: "$105",
    type: "Private",
    date: "Jan 19, 2026",
    status: "Paid",
  },
  {
    id: "TXN001008",
    name: "Darlene Robertson",
    email: "michelle.rivera@example.com",
    avatar: "https://i.pravatar.cc/40?img=9",
    amount: "$250",
    type: "Group",
    date: "Jan 24, 2026",
    status: "Paid",
  },
];

const TYPE_STYLE: Record<string, string> = {
  Private: "bg-blue-50 text-blue-600",
  Group: "bg-orange-50 text-orange-500",
};

// ─── Sub-Components ───────────────────────────────────────────────────────────

function AnimatedValue({ text }: { text: string }) {
  const numeric = parseFloat(text.replace(/[^0-9.]/g, "")) || 0;
  const prefix = text.match(/^[^0-9]*/)?.[0] ?? "";
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const duration = 1000;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(numeric * eased));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [numeric]);

  return (
    <>
      {prefix}
      {count.toLocaleString()}
    </>
  );
}

function StatCard({
  icon,
  iconBg,
  label,
  value,
  subLabel,
  subColor,
  shadowColor,
}: StatCardProps) {
  const cardVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -5,
        boxShadow: `0 15px 30px -10px ${shadowColor}`,
      }}
      className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 transition-all duration-300 cursor-default"
    >
      <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
        <div
          className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl ${iconBg} flex items-center justify-center text-sm sm:text-base md:text-xl transition-transform duration-300 group-hover:scale-110`}
        >
          {icon}
        </div>
        <span className="text-[11px] sm:text-[13px] md:text-[14px] font-semibold text-gray-700 leading-none">
          {label}
        </span>
      </div>
      <div className="text-[20px] sm:text-[24px] md:text-[28px] font-medium text-gray-900 leading-tight">
        <AnimatedValue text={value} />
      </div>
      <div
        className={`text-[10px] sm:text-[12px] md:text-[13px] mt-0.5 sm:mt-1 font-medium ${subColor}`}
      >
        {subLabel}
      </div>
    </motion.div>
  );
}

function RevenueChart() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5">
      <div className="mb-4">
        <div className="text-[14px] sm:text-[16px] font-bold text-gray-900">
          Revenue Overview
        </div>
        <div className="text-[10px] sm:text-[12px] text-gray-500">
          Monthly earnings, Jan–Jun 2024
        </div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart
          data={REVENUE_DATA}
          margin={{ top: 5, right: 10, left: -25, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#F3F4F6"
            vertical={false}
          />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 10, fill: "#9CA3AF" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: "#9CA3AF" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v / 1000}k`}
          />
          <Tooltip contentStyle={{ fontSize: "12px" }} />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#F97316"
            strokeWidth={2.5}
            dot={{ r: 2.5, fill: "#000", strokeWidth: 0 }}
            activeDot={{ r: 4, fill: "#000", strokeWidth: 0 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function EarningDashboard() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(TRANSACTIONS.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = TRANSACTIONS.slice(startIndex, startIndex + itemsPerPage);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  return (
    <div className="bg-[#F9FAFB] min-h-full">
      {/* Header */}
      <div className="mb-5 sm:mb-6">
        <h1 className="text-lg sm:text-xl md:text-2xl lg:text-[28px] font-medium text-gray-900 leading-tight">
          Earnings & Payouts
        </h1>
        <p className="text-[11px] sm:text-[13px] md:text-[14px] text-gray-500 mt-0.5">
          Track your revenue and manage payouts
        </p>
      </div>

      {/* Animated Stat Cards Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-5 sm:mb-6"
      >
        <StatCard
          icon="💰"
          iconBg="bg-green-100"
          label="Total Earning"
          value="$59,840"
          subLabel="all time"
          subColor="text-green-600"
          shadowColor="rgba(22, 163, 74, 0.12)"
        />
        <StatCard
          icon="🛍️"
          iconBg="bg-orange-100"
          label="This month"
          value="$12,840"
          subLabel="+18% vs last month"
          subColor="text-orange-500"
          shadowColor="rgba(249, 115, 22, 0.12)"
        />
        <StatCard
          icon="🧾"
          iconBg="bg-purple-100"
          label="Pending Payout"
          value="$3,240"
          subLabel="Processing"
          subColor="text-purple-500"
          shadowColor="rgba(168, 85, 247, 0.12)"
        />
      </motion.div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 mb-6 sm:mb-8">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 flex flex-col items-center">
          <h3 className="text-[14px] sm:text-[16px] font-bold text-gray-900 self-start mb-4">
            Paid Student
          </h3>
          <div className="relative">
            <PieChart width={140} height={140}>
              <Pie
                data={PIE_DATA}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={65}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
              >
                {PIE_DATA.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} />
                ))}
              </Pie>
            </PieChart>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[9px] sm:text-[10px] text-gray-400">
                Total
              </span>
              <span className="text-base sm:text-xl font-bold">120</span>
            </div>
          </div>
          <div className="flex gap-3 sm:gap-4 mt-4 text-[10px] sm:text-[12px] font-medium">
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-400" /> Group
            </span>
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Private
            </span>
          </div>
        </div>
      </div>

      {/* Transactions Table Section */}
      <div className="w-full overflow-x-auto bg-white rounded-xl shadow-sm border border-[#E3E3E4]">
        <table className="min-w-[800px] w-full text-sm">
          <thead className="border-b border-[#DBE0E5] bg-gray-50">
            <tr>
              {[
                "Transaction ID",
                "Student Name",
                "Amount",
                "Type",
                "Date",
                "Status",
              ].map((h) => (
                <th
                  key={h}
                  className="text-left text-[11px] sm:text-[12px] md:text-[13px] font-semibold text-gray-500 px-4 sm:px-5 py-3 sm:py-4 uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {currentData.map((txn) => (
              <tr
                key={txn.id}
                className="hover:bg-gray-50/50 transition-colors"
              >
                <td className="px-4 sm:px-5 py-3 sm:py-4 text-[11px] sm:text-[13px] text-gray-800">
                  {txn.id}
                </td>
                <td className="px-4 sm:px-5 py-3 sm:py-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <img
                      src={txn.avatar}
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover"
                      alt=""
                    />
                    <div className="min-w-0">
                      <div className="font-light text-gray-900 text-[11px] sm:text-[13px] truncate">
                        {txn.name}
                      </div>
                      <div className="text-[9px] sm:text-[11px] text-gray-600 truncate">
                        {txn.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 sm:px-5 py-3 sm:py-4 font-medium text-gray-900 text-[11px] sm:text-[13px]">
                  {txn.amount}
                </td>
                <td className="px-4 sm:px-5 py-3 sm:py-4">
                  <span
                    className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[12px] font-medium ${TYPE_STYLE[txn.type]}`}
                  >
                    {txn.type}
                  </span>
                </td>
                <td className="px-4 sm:px-5 py-3 sm:py-4 text-[11px] sm:text-[13px] text-gray-800">
                  {txn.date}
                </td>
                <td className="px-4 sm:px-5 py-3 sm:py-4">
                  <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[12px] font-medium bg-green-50 text-green-600">
                    {txn.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between mt-5 gap-4 px-1 pb-10">
        <span className="text-[10px] sm:text-[12px] md:text-[13px] text-gray-500 font-medium">
          Showing {startIndex + 1}-
          {Math.min(startIndex + itemsPerPage, TRANSACTIONS.length)} of{" "}
          {TRANSACTIONS.length}
        </span>
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="px-2 cursor-pointer py-1 sm:px-3 sm:py-1.5 rounded-lg border border-gray-200 text-[10px] sm:text-[12px] text-gray-600 font-bold hover:bg-gray-50 disabled:opacity-40 transition-opacity"
          >
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setCurrentPage(p)}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-[10px] sm:text-[12px] font-bold transition-all ${p === currentPage ? "bg-[#1A3C34] text-white shadow-md shadow-[#1A3C34]/20" : "border border-gray-200 text-gray-500 hover:bg-gray-50"}`}
            >
              {p}
            </button>
          ))}
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="px-2 cursor-pointer py-1 sm:px-3 sm:py-1.5 rounded-lg border border-gray-200 text-[10px] sm:text-[12px] text-gray-600 font-bold hover:bg-gray-50 disabled:opacity-40 transition-opacity"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
