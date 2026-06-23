import { FaArrowUp } from "react-icons/fa";
import {
  // FaSackDollar,
  Users,
  // FaUserGraduate,
  // GiGraduateCap,
  // LiaUserClockSolid,
  Calendar,
  Wallet,
  Layers,
  // GiGraduateCap,
} from "lucide-react";
import { FaSackDollar } from "react-icons/fa6";
import { FaUserGraduate } from "react-icons/fa6";
import { GiGraduateCap } from "react-icons/gi";
import { LiaUserClockSolid } from "react-icons/lia";

// FaSackDollar;

export interface StatusItem {
  title: string;
  amount: string;
  change?: string;
  unit?: string;
}

interface DashboardCardProps {
  statusData?: StatusItem[];
  isLoading?: boolean;
}

const DashboardCard = ({ statusData, isLoading }: DashboardCardProps) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="w-full bg-white rounded-[12px] border border-[#F2F4F7] p-5 flex flex-col justify-between shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] animate-pulse"
          >
            {/* Skeleton Top Row */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[8px] bg-gray-200 shrink-0" />
              <div className="h-4 bg-gray-200 rounded w-24" />
            </div>

            {/* Skeleton Bottom Row */}
            <div className="mt-5 flex flex-col gap-2">
              <div className="h-8 bg-gray-200 rounded w-20" />
              <div className="h-3 bg-gray-100 rounded w-32" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Fallback default data matching the screenshot exactly
  const defaultStatusData: StatusItem[] = [
    {
      title: "Total Revenue",
      amount: "$328,500",
    },
    {
      title: "Total User",
      amount: "757",
    },
    {
      title: "Active Students",
      amount: "673",
    },
    {
      title: "Active Teacher",
      amount: "84",
    },
    {
      title: "Pending teacher",
      amount: "5",
    },
    {
      title: "Active Courses",
      amount: "96",
    },
    {
      title: "Pending Payouts",
      amount: "$45,230",
    },
    {
      title: "Active Group",
      amount: "22",
    },
  ];

  const dataToRender = statusData || defaultStatusData;

  const getCardTheme = (title: string, amount: string) => {
    const normalizedTitle = title.toLowerCase();

    if (normalizedTitle.includes("revenue")) {
      return {
        Icon: FaSackDollar,
        containerClass: "bg-[#ECFDF5] border border-[#D1FADF]",
        iconColor: "#079455",
        amountColor: "text-[#101828]",
      };
    }
    if (amount === "Successful" || normalizedTitle.includes("audit")) {
      return {
        Icon: FaSackDollar,
        containerClass: "bg-[#ECFDF5] border border-[#D1FADF]",
        iconColor: "#079455",
        amountColor: "text-[#079455]", // success green
      };
    }
    if (normalizedTitle.includes("payout")) {
      return {
        Icon: Wallet,
        containerClass: "bg-[#FEF2F2] border border-[#FEE2E2]",
        iconColor: "#D92D20",
        amountColor: "text-[#101828]",
      };
    }
    if (
      normalizedTitle.includes("pending teacher") ||
      normalizedTitle.includes("critical")
    ) {
      return {
        Icon: LiaUserClockSolid,
        containerClass: "bg-[#FEF2F2] border border-[#FEE2E2]",
        iconColor: "#D92D20",
        amountColor: "text-[#101828]",
      };
    }
    if (normalizedTitle.includes("student")) {
      return {
        Icon: FaUserGraduate,
        containerClass: "bg-[#FFF1F2] border border-[#FFE4E6]",
        iconColor: "#d95da3",
        amountColor: "text-[#101828]",
      };
    }
    if (normalizedTitle.includes("teacher")) {
      return {
        Icon: GiGraduateCap,
        containerClass: "bg-[#F0FDFA] border border-[#CCFBF1]",
        iconColor: "#0D9488",
        amountColor: "text-[#101828]",
      };
    }
    if (
      normalizedTitle.includes("user") ||
      normalizedTitle.includes("staff") ||
      normalizedTitle.includes("patient")
    ) {
      return {
        Icon: Users,
        containerClass: "bg-[#EFF8FF] border border-[#D1E9FF]",
        iconColor: "#1570EF",
        amountColor: "text-[#101828]",
      };
    }
    if (normalizedTitle.includes("course")) {
      return {
        Icon: Calendar,
        containerClass: "bg-[#F8F9FA] border border-[#E4E7EC]",
        iconColor: "#475467",
        amountColor: "text-[#101828]",
      };
    }
    if (normalizedTitle.includes("group")) {
      return {
        Icon: GiGraduateCap,
        containerClass: "bg-[#EFF8FF] border border-[#D1E9FF]",
        iconColor: "#1570EF",
        amountColor: "text-[#101828]",
      };
    }

    // Fallback
    return {
      Icon: GiGraduateCap,
      containerClass: "bg-[#F8F9FA] border border-[#E4E7EC]",
      iconColor: "#475467",
      amountColor: "text-[#101828]",
    };
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
      {dataToRender.map((single) => {
        const isNegative = single.change?.includes("-") || false;
        const changeColorClass = isNegative
          ? "text-[#E35A5F]"
          : "text-[#12CC1E]";
        const theme = getCardTheme(single.title, single.amount);
        const IconComponent = theme.Icon;

        return (
          <div
            key={single.title}
            className="w-full bg-white rounded-[12px] border border-[#F2F4F7] p-5 flex flex-col justify-between shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)] hover:shadow-md transition-shadow duration-200"
          >
            {/* Top Row: Icon & Title */}
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-[8px] flex items-center justify-center ${theme.containerClass}`}
              >
                <IconComponent
                  className="w-5 h-5"
                  style={{ color: theme.iconColor }}
                />
              </div>
              <span className="text-[15px] font-medium text-[#344054] leading-tight font-sans">
                {single.title}
              </span>
            </div>

            {/* Bottom Row: Amount and Subtext */}
            <div className="mt-5 flex flex-col gap-1">
              <h2
                className={`text-2xl sm:text-[28px] font-semibold tracking-[-0.6px] font-sans ${theme.amountColor}`}
              >
                {single.amount}
              </h2>

              {/* Change/Unit row */}
              {(single.change || single.unit) && (
                <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-medium font-sans">
                  {single.change && (
                    <span
                      className={`flex items-center gap-0.5 ${changeColorClass}`}
                    >
                      <FaArrowUp
                        className="w-3 h-3"
                        style={{
                          transform: isNegative ? "rotate(180deg)" : "none",
                        }}
                      />
                      {single.change}
                    </span>
                  )}
                  {single.unit && (
                    <span className="text-[#475467]">{single.unit}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DashboardCard;
