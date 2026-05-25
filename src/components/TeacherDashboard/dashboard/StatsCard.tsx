import { LucideProps } from "lucide-react";
import { ElementType } from "react";

interface StatsCardProps {
  id: string;
  label: string;
  value: string;
  change: string;
  icon: ElementType<LucideProps>;
  iconBg: string;
  iconColor: string;
}

export default function StatsCard({
  label,
  value,
  change,
  icon: Icon,
  iconBg,
  iconColor,
}: StatsCardProps) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100">
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center ${iconBg}`}
        >
          <Icon size={18} className={iconColor} />
        </div>
        <span className="text-[13px] font-medium text-gray-500">{label}</span>
      </div>
      <p className="text-[30px] font-bold text-gray-900 leading-none">
        {value}
      </p>
      {change && <p className="text-[12px] text-gray-400 mt-2">{change}</p>}
    </div>
  );
}
