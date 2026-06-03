import { ElementType, useState, useEffect, useRef } from "react";
import { LucideProps } from "lucide-react";

interface StatsCardProps {
  id: string;
  label: string;
  value: string;
  change?: string;
  icon?: ElementType<LucideProps>;
  iconSrc?: string;
  iconBg: string;
  iconColor?: string;
}

// value string থেকে prefix/number/suffix আলাদা করে count-up করে
function AnimatedNumber({ text }: { text: string }) {
  const numeric = parseFloat(text.replace(/[^0-9.]/g, "")) || 0;
  const prefix = text.match(/^[^0-9]*/)?.[0] ?? "";
  const suffix = text.match(/[0-9]([^0-9]*)$/)?.[1] ?? "";

  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const duration = 1000;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) * (1 - progress);
      setCount(Math.round(numeric * eased));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [numeric]);

  return (
    <>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </>
  );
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
  // value-এ number আছে কিনা চেক করে — না থাকলে সরাসরি দেখাবে
  const hasNumber = /[0-9]/.test(value);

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

      {/* Value — count-up যদি number থাকে */}
      <p className="text-[24px] sm:text-[28px] lg:text-[30px] font-medium text-gray-900 leading-none">
        {hasNumber ? <AnimatedNumber text={value} /> : value}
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
