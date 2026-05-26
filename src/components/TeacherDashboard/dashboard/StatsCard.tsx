import { ElementType } from "react";
import { LucideProps } from "lucide-react";

interface StatsCardProps {
  id: string;
  label: string;
  value: string;
  change?: string;
  /** Pass either a Lucide icon component OR leave undefined and use iconSrc */
  icon?: ElementType<LucideProps>;
  /** Public image URL — takes priority over `icon` when provided */
  iconSrc?: string;
  iconBg: string;
  iconColor?: string;
}

export default function StatsCard({
  label,
  value,
  change,
  icon: Icon,
  iconSrc,
  iconBg,
  iconColor = "text-gray-600",
}: StatsCardProps) {
  return (
    <div
      className="
        bg-white rounded-2xl p-4 sm:p-5 border border-gray-100
        cursor-default select-none
        transition-all duration-300 ease-out
        hover:-translate-y-1
        hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]
        group
      "
    >
      {/* Icon + Label */}
      <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
        <div
          className={`
            w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center shrink-0
            ${iconBg}
            transition-transform duration-300 group-hover:scale-110
          `}
        >
          {iconSrc ? (
            <img
              src={iconSrc}
              alt={label}
              className="w-4 h-4 sm:w-[18px] sm:h-[18px] object-contain"
            />
          ) : Icon ? (
            <Icon size={18} className={iconColor} />
          ) : null}
        </div>
        <span className="text-[12px] sm:text-[13px] font-medium text-gray-500 leading-tight">
          {label}
        </span>
      </div>

      {/* Value */}
      <p className="text-[24px] sm:text-[28px] lg:text-[30px] font-bold text-gray-900 leading-none">
        {value}
      </p>

      {/* Change */}
      {change && (
        <p className="text-[11px] sm:text-[12px] text-gray-400 mt-1.5 sm:mt-2">
          {change}
        </p>
      )}
    </div>
  );
}
