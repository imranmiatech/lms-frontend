import React from "react";
import { TrendingUp, CreditCard, Wallet } from "lucide-react";
import { FaSackDollar } from "react-icons/fa6";

import { useGetPaymentOverviewQuery } from "@/redux/features/admin/adminPayment/adminPaymentApi";

// Money Bag SVG matching the drawstring bag in the screenshot
// const MoneyBagIcon = () => (
//   <svg
//     className="w-5 h-5 text-[#059669]"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     viewBox="0 0 24 24"
//   >
//     <path d="M12 2a3 3 0 0 0-3 3c0 .87.37 1.66.97 2.22A6 6 0 0 0 6 13c0 2.25 1.5 4.5 4 5.3V20a2 2 0 1 0 4 0v-1.7c2.5-.8 4-3.05 4-5.3a6 6 0 0 0-3.97-5.78C14.63 6.66 15 5.87 15 5a3 3 0 0 0-3-3z" />
//     <path d="M10 13h4" />
//     <path d="M12 11v4" />
//   </svg>
// );

const AdminPaymentStats: React.FC = () => {
  const { data, isLoading } = useGetPaymentOverviewQuery({ page: 1, limit: 1 });
  const summary = data?.data?.summary;

  const stats = [
    {
      title: "Total Revenue",
      value: summary?.totalRevenue?.amountLabel || "$0",
      iconBg: "bg-[#ECFDF5]",
      icon: <FaSackDollar className="w-5 h-5 text-[#059669]" />,
    },
    {
      title: "Commission Revenue",
      value: summary?.commissionRevenue?.amountLabel || "$0",
      iconBg: "bg-[#EFF6FF]",
      icon: <TrendingUp className="w-5 h-5 text-[#2563EB]" strokeWidth={2.5} />,
    },
    {
      title: "Pending Payments",
      value: summary?.pendingPayments?.amountLabel || "$0",
      iconBg: "bg-[#FFF7ED]",
      icon: <CreditCard className="w-5 h-5 text-[#EA580C]" strokeWidth={2.5} />,
    },
    {
      title: "Completed Payouts",
      value: summary?.completedPayouts?.amountLabel || "$0",
      iconBg: "bg-[#F3E8FF]",
      icon: <Wallet className="w-5 h-5 text-[#9333EA]" strokeWidth={2.5} />,
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6 sm:mb-8 font-sans animate-pulse">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="bg-white rounded-[12px] p-6 border border-[#E5E7EB] shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] flex flex-col"
          >
            <div className="w-10 h-10 rounded-lg bg-gray-200" />
            <div className="h-4 bg-gray-200 rounded w-24 mt-6" />
            <div className="h-8 bg-gray-200 rounded w-32 mt-3" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6 sm:mb-8 font-sans">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-[12px] p-6 border border-[#E5E7EB] shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] flex flex-col hover:shadow-md transition-shadow duration-200"
        >
          {/* Icon Box */}
          <div
            className={`w-10 h-10 shrink-0 rounded-lg flex items-center justify-center ${stat.iconBg}`}
          >
            {stat.icon}
          </div>

          {/* Title */}
          <span className="text-[14px] font-semibold text-[#475467] mt-6 leading-tight">
            {stat.title}
          </span>

          {/* Value */}
          <h3 className="text-[28px] sm:text-[30px] lg:text-[32px] font-bold text-[#1D2939] mt-3 leading-none truncate">
            {stat.value}
          </h3>
        </div>
      ))}
    </div>
  );
};

export default AdminPaymentStats;
