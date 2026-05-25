interface RecentActivityItemProps {
  id?: string;
  title: string;
  subtitle: string;
  time: string;
}

export default function RecentActivityItem({
  title,
  subtitle,
  time,
}: RecentActivityItemProps) {
  return (
    <div className="p-3 rounded-xl border border-gray-100 bg-white hover:bg-gray-50 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[13px] font-semibold text-gray-900">{title}</p>
          <p className="text-[12px] text-gray-400 mt-0.5">{subtitle}</p>
        </div>
        <span className="text-[11px] text-gray-400 whitespace-nowrap shrink-0">
          {time}
        </span>
      </div>
    </div>
  );
}
