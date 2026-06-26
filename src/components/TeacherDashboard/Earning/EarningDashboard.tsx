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
import { AlertCircle, Loader2 } from "lucide-react";
import {
  useGetTutorDashboardMetaQuery,
  useGetTutorDashboardTransactionsQuery,
} from "../../../redux/features/TeacherDashApi/Earnings/earningsApi";
import type { TutorTransaction } from "../../../redux/features/TeacherDashApi/Earnings/earningsTypes";

// ─── Static config ─────────────────────────────────────────────────────────

const PIE_COLORS = ["#F59E0B", "#3B82F6"]; // Group, Private

const TYPE_STYLE: Record<string, string> = {
  private: "bg-blue-50 text-blue-600",
  group: "bg-orange-50 text-orange-500",
};

const STATUS_STYLE: Record<string, string> = {
  paid: "bg-green-50 text-green-600",
  pending: "bg-yellow-50 text-yellow-600",
  failed: "bg-red-50 text-red-600",
};

// ─── Helpers ────────────────────────────────────────────────────────────────

function formatCurrency(amount: number): string {
  return `$${amount.toLocaleString()}`;
}

function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function getInitials(name: string): string {
  if (!name) return "NA";
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

// ─── Animated number ───────────────────────────────────────────────────────

function AnimatedValue({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const duration = 1000;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(value * eased));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [value]);

  return <>${count.toLocaleString()}</>;
}

// ─── Stat card ──────────────────────────────────────────────────────────────

interface StatCardProps {
  icon: string;
  iconBg: string;
  label: string;
  value: number;
  subLabel: string;
  subColor: string;
  shadowColor: string;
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
        <AnimatedValue value={value} />
      </div>
      <div
        className={`text-[10px] sm:text-[12px] md:text-[13px] mt-0.5 sm:mt-1 font-medium ${subColor}`}
      >
        {subLabel}
      </div>
    </motion.div>
  );
}

// ─── Revenue chart ──────────────────────────────────────────────────────────

function RevenueChart({
  data,
  period,
}: {
  data: { month: string; amount: number }[];
  period: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5">
      <div className="mb-4">
        <div className="text-[14px] sm:text-[16px] font-bold text-gray-900">
          Revenue Overview
        </div>
        <div className="text-[10px] sm:text-[12px] text-gray-500">
          Monthly earnings, {period}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart
          data={data}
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
          <Tooltip
            contentStyle={{ fontSize: "12px" }}
            formatter={(value: number) => [`$${value}`, "Revenue"]}
          />
          <Line
            type="monotone"
            dataKey="amount"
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

// ─── Loading / Error fallback ──────────────────────────────────────────────

function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 animate-pulse">
      <div className="h-9 w-9 rounded-xl bg-gray-100 mb-3" />
      <div className="h-6 w-24 bg-gray-100 rounded mb-2" />
      <div className="h-3 w-16 bg-gray-100 rounded" />
    </div>
  );
}

function ErrorBlock({ message }: { message: string }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col items-center justify-center text-center gap-2">
      <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center">
        <AlertCircle size={22} />
      </div>
      <p className="text-[13px] text-gray-600">{message}</p>
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────

export default function EarningDashboard() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // ── Meta (cards, revenue chart, paid student pie) ──
  const {
    data: metaRes,
    isLoading: isMetaLoading,
    isError: isMetaError,
  } = useGetTutorDashboardMetaQuery();

  // ── Transactions (paginated table) ──
  const {
    data: txnRes,
    isLoading: isTxnLoading,
    isFetching: isTxnFetching,
    isError: isTxnError,
  } = useGetTutorDashboardTransactionsQuery({
    page: currentPage,
    limit: itemsPerPage,
  });

  const meta = metaRes?.data;
  const transactions: TutorTransaction[] = txnRes?.data ?? [];
  const txnMeta = txnRes?.meta;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  // ── Pie chart data (derived from meta) ──
  const pieData = meta
    ? [
        { name: "Group", value: meta.paidStudent.group.percentage },
        { name: "Private", value: meta.paidStudent.private.percentage },
      ]
    : [];

  const hasPieData = meta ? meta.paidStudent.total > 0 : false;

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

      {/* Stat cards */}
      {isMetaLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-5 sm:mb-6">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : isMetaError || !meta ? (
        <div className="mb-5 sm:mb-6">
          <ErrorBlock message="Failed to load earnings summary." />
        </div>
      ) : (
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
            value={meta.cards.totalEarning.amount}
            subLabel={meta.cards.totalEarning.label}
            subColor="text-green-600"
            shadowColor="rgba(22, 163, 74, 0.12)"
          />
          <StatCard
            icon="🛍️"
            iconBg="bg-orange-100"
            label="This month"
            value={meta.cards.thisMonth.amount}
            subLabel={`${
              meta.cards.thisMonth.changePercentage >= 0 ? "+" : ""
            }${meta.cards.thisMonth.changePercentage}% ${meta.cards.thisMonth.label}`}
            subColor={
              meta.cards.thisMonth.changePercentage >= 0
                ? "text-orange-500"
                : "text-red-500"
            }
            shadowColor="rgba(249, 115, 22, 0.12)"
          />
          <StatCard
            icon="🧾"
            iconBg="bg-purple-100"
            label="Pending Payout"
            value={meta.cards.pendingPayout.amount}
            subLabel={meta.cards.pendingPayout.label}
            subColor="text-purple-500"
            shadowColor="rgba(168, 85, 247, 0.12)"
          />
        </motion.div>
      )}

      {/* Revenue chart + Paid student pie */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 mb-6 sm:mb-8">
        <div className="lg:col-span-2">
          {isMetaLoading ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 h-[268px] animate-pulse" />
          ) : isMetaError || !meta ? (
            <ErrorBlock message="Failed to load revenue overview." />
          ) : (
            <RevenueChart
              data={meta.revenueOverview.data}
              period={meta.revenueOverview.period}
            />
          )}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 flex flex-col items-center">
          <h3 className="text-[14px] sm:text-[16px] font-bold text-gray-900 self-start mb-4">
            Paid Student
          </h3>

          {isMetaLoading ? (
            <div className="w-[140px] h-[140px] rounded-full bg-gray-100 animate-pulse" />
          ) : isMetaError || !meta ? (
            <p className="text-[12px] text-gray-400 my-auto">
              Unable to load data.
            </p>
          ) : !hasPieData ? (
            <div className="flex flex-col items-center justify-center h-[140px] text-center">
              <span className="text-2xl font-bold text-gray-300">0</span>
              <span className="text-[11px] text-gray-400 mt-1">
                No paid students yet
              </span>
            </div>
          ) : (
            <div className="relative">
              <PieChart width={140} height={140}>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i]} />
                  ))}
                </Pie>
              </PieChart>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[9px] sm:text-[10px] text-gray-400">
                  Total
                </span>
                <span className="text-base sm:text-xl font-bold">
                  {meta.paidStudent.total}
                </span>
              </div>
            </div>
          )}

          <div className="flex gap-3 sm:gap-4 mt-4 text-[10px] sm:text-[12px] font-medium">
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-400" /> Group
              {meta ? ` (${meta.paidStudent.group.count})` : ""}
            </span>
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Private
              {meta ? ` (${meta.paidStudent.private.count})` : ""}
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
                "Invoice",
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
            {/* Loading */}
            {isTxnLoading &&
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="animate-pulse">
                  {Array.from({ length: 6 }).map((__, j) => (
                    <td key={j} className="px-4 sm:px-5 py-3 sm:py-4">
                      <div className="h-3 w-20 bg-gray-100 rounded" />
                    </td>
                  ))}
                </tr>
              ))}

            {/* Error */}
            {isTxnError && !isTxnLoading && (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-10 text-[13px] text-red-400"
                >
                  Failed to load transactions. Please try again.
                </td>
              </tr>
            )}

            {/* Empty */}
            {!isTxnLoading && !isTxnError && transactions.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-10 text-[13px] text-gray-400"
                >
                  No transactions found.
                </td>
              </tr>
            )}

            {/* Data rows */}
            {!isTxnLoading &&
              !isTxnError &&
              transactions.map((txn) => (
                <tr
                  key={txn.transactionId}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-4 sm:px-5 py-3 sm:py-4 text-[11px] sm:text-[13px] text-gray-800">
                    {txn.transactionId ? `${txn.transactionId.substring(0, 8)}...` : "—"}
                  </td>
                  <td className="px-4 sm:px-5 py-3 sm:py-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      {txn.studentImage ? (
                        <img
                          src={txn.studentImage}
                          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover"
                          alt={txn.studentName ?? "Student"}
                        />
                      ) : (
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                          <span className="text-[10px] font-bold text-gray-500">
                            {getInitials(txn.studentName ?? "NA")}
                          </span>
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="font-light text-gray-900 text-[11px] sm:text-[13px] truncate">
                          {txn.studentName ?? "Unknown"}
                        </div>
                        <div className="text-[9px] sm:text-[11px] text-gray-600 truncate">
                          {txn.studentEmail ?? "—"}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 sm:px-5 py-3 sm:py-4 font-medium text-gray-900 text-[11px] sm:text-[13px]">
                    {formatCurrency(txn.amount)}
                  </td>
                  <td className="px-4 sm:px-5 py-3 sm:py-4">
                    <span
                      className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[12px] font-medium ${
                        TYPE_STYLE[txn.type] ?? "bg-gray-50 text-gray-600"
                      }`}
                    >
                      {capitalize(txn.type)}
                    </span>
                  </td>
                  <td className="px-4 sm:px-5 py-3 sm:py-4 text-[11px] sm:text-[13px] text-gray-800">
                    {formatDate(txn.date)}
                  </td>
                  <td className="px-4 sm:px-5 py-3 sm:py-4">
                    <span
                      className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[12px] font-medium ${
                        STATUS_STYLE[txn.status] ?? "bg-gray-50 text-gray-600"
                      }`}
                    >
                      {capitalize(txn.status)}
                    </span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {txnMeta && txnMeta.total > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between mt-5 gap-4 px-1 pb-10">
          <span className="text-[10px] sm:text-[12px] md:text-[13px] text-gray-500 font-medium flex items-center gap-2">
            Showing {txnMeta.from}-{txnMeta.to} of {txnMeta.total}
            {isTxnFetching && (
              <Loader2 size={12} className="animate-spin text-gray-400" />
            )}
          </span>
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              disabled={!txnMeta.hasPreviousPage}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-2 cursor-pointer py-1 sm:px-3 sm:py-1.5 rounded-lg border border-gray-200 text-[10px] sm:text-[12px] text-gray-600 font-bold hover:bg-gray-50 disabled:opacity-40 transition-opacity"
            >
              Prev
            </button>
            {Array.from({ length: txnMeta.totalPages }, (_, i) => i + 1).map(
              (p) => (
                <button
                  key={p}
                  onClick={() => setCurrentPage(p)}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-[10px] sm:text-[12px] font-bold transition-all ${
                    p === currentPage
                      ? "bg-[#1A3C34] text-white shadow-md shadow-[#1A3C34]/20"
                      : "border border-gray-200 text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  {p}
                </button>
              ),
            )}
            <button
              disabled={!txnMeta.hasNextPage}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-2 cursor-pointer py-1 sm:px-3 sm:py-1.5 rounded-lg border border-gray-200 text-[10px] sm:text-[12px] text-gray-600 font-bold hover:bg-gray-50 disabled:opacity-40 transition-opacity"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
