interface CourseHeaderProps {
  title: string;
  description: string;
  image: string;
}

export default function CourseHeader({
  title,
  description,
  image,
}: CourseHeaderProps) {
  return (
    <div className="flex items-start gap-3 sm:gap-4">
      {/* ইমেজ সাইজও ডিভাইস অনুযায়ী রেসপন্সিভ করা হয়েছে */}
      <img
        src={image}
        alt={title}
        className="w-16 h-12 sm:w-20 sm:h-16 md:w-[90px] md:h-[70px] rounded-xl object-cover shrink-0"
      />

      <div className="min-w-0">
        {" "}
        {/* text overflow রোধ করার জন্য min-w-0 */}
        {/* 
          Title: 
          - Mobile: text-lg (~18px)
          - Tablet (sm): text-xl (~20px)
          - Desktop (md): text-[24px]
        */}
        <h1 className="text-lg sm:text-xl md:text-[24px] font-medium text-gray-900 leading-tight truncate sm:whitespace-normal">
          {title}
        </h1>
        {/* 
          Description: 
          - Mobile: text-[11px]
          - Tablet (sm): text-[12px]
          - Desktop (md): text-[13px]
        */}
        <p className="text-[11px] sm:text-[12px] md:text-[13px] text-gray-500 mt-0.5 sm:mt-1 max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
