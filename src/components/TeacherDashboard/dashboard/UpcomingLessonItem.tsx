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
    <div className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-white hover:bg-gray-50 transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-[52px] h-[52px] rounded-xl overflow-hidden shrink-0 bg-gray-100">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <p className="text-[14px] font-semibold text-gray-900">{title}</p>
          <p className="text-[12px] text-gray-400 mt-0.5">{datetime}</p>
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
        <span className="text-[12px] text-purple-500 font-medium">
          {status}
        </span>
      </div>
    </div>
  );
}
