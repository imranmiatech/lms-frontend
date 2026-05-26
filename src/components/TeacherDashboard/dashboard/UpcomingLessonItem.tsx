interface UpcomingLessonItemProps {
  id?: string;
  title: string;
  datetime: string;
  status: string;
  thumbnail: string;
}

export default function UpcomingLessonItem({
  title,
  datetime,
  status,
  thumbnail,
}: UpcomingLessonItemProps) {
  return (
    <div
      className="
        flex items-center justify-between
        p-3 rounded-xl border border-gray-100 bg-white
        transition-all duration-200
        hover:bg-gray-50 hover:shadow-sm hover:-translate-y-0.5
        cursor-default
      "
    >
      {/* Left: thumbnail + text */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-[44px] h-[44px] sm:w-[52px] sm:h-[52px] rounded-xl overflow-hidden shrink-0 bg-gray-100">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="text-[13px] sm:text-[14px] font-semibold text-gray-900 truncate">
            {title}
          </p>
          <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5 truncate">
            {datetime}
          </p>
        </div>
      </div>

      {/* Status badge */}
      <div className="flex items-center gap-1.5 shrink-0 ml-2">
        <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
        <span className="text-[11px] sm:text-[12px] text-purple-500 font-medium whitespace-nowrap">
          {status}
        </span>
      </div>
    </div>
  );
}
