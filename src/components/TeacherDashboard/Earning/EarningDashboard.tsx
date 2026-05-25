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

// ─── Types ────────────────────────────────────────────────────────────────────
interface StatCardProps {
  icon: string;
  iconBg: string;
  label: string;
  value: string;
  subLabel: string;
  subColor: string;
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
  {
    id: "TXN001001",
    name: "Leslie Alexander",
    email: "alma.lawson@example.com",
    avatar: "https://i.pravatar.cc/40?img=47",
    amount: "$320",
    type: "Group",
    date: "Jan 24, 2026",
    status: "Paid",
  },
  {
    id: "TXN001007",
    name: "Savannah Nguyen",
    email: "michael.mitc@example.com",
    avatar: "https://i.pravatar.cc/40?img=23",
    amount: "$40",
    type: "Private",
    date: "Jan 19, 2026",
    status: "Paid",
  },
];

const TYPE_STYLE: Record<string, string> = {
  Private: "bg-blue-50 text-blue-600",
  Group: "bg-orange-50 text-orange-500",
};

// ─── Sub-Components ───────────────────────────────────────────────────────────
function StatCard({
  icon,
  iconBg,
  label,
  value,
  subLabel,
  subColor,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5">
      <div className="flex items-center gap-3 mb-3">
        <div
          className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center text-xl`}
        >
          {icon}
        </div>
        <span className="text-[14px] font-semibold text-gray-700">{label}</span>
      </div>
      <div className="text-[28px] font-bold text-gray-900">{value}</div>
      <div className={`text-[13px] mt-1 ${subColor}`}>{subLabel}</div>
    </div>
  );
}

function RevenueChart() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5">
      <div className="flex items-start justify-between mb-1">
        <div>
          <div className="text-[16px] font-bold text-gray-900">
            Revenue Overview
          </div>
          <div className="text-[12px] text-gray-500">
            Monthly earnings, Jan–Jun 2024
          </div>
        </div>
        <span className="text-[13px] text-gray-500">Monthly</span>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart
          data={REVENUE_DATA}
          margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: "#9CA3AF" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "#9CA3AF" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v / 1000}k`}
          />
          <Tooltip
            formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#F97316"
            strokeWidth={2}
            dot={{ r: 4, fill: "#F97316" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function PaidStudentChart() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col">
      <div className="text-[16px] font-bold text-gray-900 mb-1">
        Paid Student
      </div>
      <div className="flex items-center gap-4 text-[12px] text-gray-500 mb-2">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block" />{" "}
          Group: 35%
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />{" "}
          Private: 35%
        </span>
      </div>
      <div className="flex items-center justify-center flex-1 relative">
        <PieChart width={160} height={160}>
          <Pie
            data={PIE_DATA}
            cx={75}
            cy={75}
            innerRadius={52}
            outerRadius={72}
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
          <span className="text-[11px] text-gray-500">Total Student</span>
          <span className="text-[24px] font-bold text-gray-900">120</span>
        </div>
      </div>
    </div>
  );
}

function TransactionRow({
  txn,
  isLast,
}: {
  txn: Transaction;
  isLast: boolean;
}) {
  return (
    <tr
      className={`hover:bg-gray-50 transition-colors ${!isLast ? "border-b border-gray-100" : ""}`}
    >
      <td className="px-5 py-4 text-[13px] text-gray-600">{txn.id}</td>
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <img
            src={txn.avatar}
            alt={txn.name}
            className="w-8 h-8 rounded-full object-cover shrink-0"
          />
          <div>
            <div className="text-[13px] font-semibold text-gray-900">
              {txn.name}
            </div>
            <div className="text-[11px] text-gray-500">{txn.email}</div>
          </div>
        </div>
      </td>
      <td className="px-5 py-4 text-[14px] font-medium text-gray-800">
        {txn.amount}
      </td>
      <td className="px-5 py-4">
        <span
          className={`text-[12px] font-medium px-3 py-1 rounded-full ${TYPE_STYLE[txn.type]}`}
        >
          {txn.type}
        </span>
      </td>
      <td className="px-5 py-4 text-[13px] text-gray-600">{txn.date}</td>
      <td className="px-5 py-4">
        <span className="text-[12px] font-medium px-3 py-1 rounded-full bg-green-50 text-green-600">
          {txn.status}
        </span>
      </td>
    </tr>
  );
}

function TransactionTable() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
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
                className="text-left text-[13px] font-semibold text-gray-600 px-5 py-3.5"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {TRANSACTIONS.map((t, i) => (
            <TransactionRow
              key={t.id}
              txn={t}
              isLast={i === TRANSACTIONS.length - 1}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Pagination() {
  return (
    <div className="flex items-center justify-between mt-5">
      <span className="text-[13px] text-gray-500">
        Showing 7 to 10 of 35 users
      </span>
      <div className="flex items-center gap-1.5">
        <button className="px-3 py-1.5 rounded-lg border border-gray-200 text-[13px] text-gray-600 hover:bg-gray-50">
          Previous
        </button>
        {[1, 2, 3].map((p) => (
          <button
            key={p}
            className={`w-8 h-8 rounded-lg text-[13px] font-medium ${p === 1 ? "bg-[#1A3C34] text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
          >
            {p}
          </button>
        ))}
        <button className="px-3 py-1.5 rounded-lg border border-gray-200 text-[13px] text-gray-600 hover:bg-gray-50">
          Next
        </button>
      </div>
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function EarningDashboard() {
  return (
    <div className="p-8 bg-[#F9FAFB] min-h-full">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[28px] font-bold text-gray-900">
          Earnings & Payouts
        </h1>
        <p className="text-[14px] text-gray-500 mt-1">
          Track your revenue and manage payouts
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
        <StatCard
          icon="💰"
          iconBg="bg-green-100"
          label="Total Earning"
          value="$59,840"
          subLabel="all time"
          subColor="text-green-600"
        />
        <StatCard
          icon="🛍️"
          iconBg="bg-orange-100"
          label="This month"
          value="$12,840"
          subLabel="+18% vs last month"
          subColor="text-orange-500"
        />
        <StatCard
          icon="🧾"
          iconBg="bg-purple-100"
          label="Pending Payout"
          value="$3,240"
          subLabel="Processing"
          subColor="text-purple-500"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <PaidStudentChart />
      </div>

      {/* Transactions */}
      <TransactionTable />
      <Pagination />
    </div>
  );
}
