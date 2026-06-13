import { Loader2 } from "lucide-react";
import { useGetClassOverviewQuery } from "../../../redux/features/TeacherDashApi/GroupClass/classApi";

interface CourseHeaderProps {
  courseId: string;
}

export default function CourseHeader({ courseId }: CourseHeaderProps) {
  const { data, isLoading } = useGetClassOverviewQuery(courseId);

  if (isLoading) {
    return (
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="w-16 h-12 sm:w-20 sm:h-16 md:w-[90px] md:h-[70px] rounded-xl bg-gray-200 animate-pulse shrink-0" />
        <div className="min-w-0 flex-1 space-y-2 pt-1">
          <div className="h-5 bg-gray-200 animate-pulse rounded w-2/3" />
          <div className="h-3 bg-gray-100 animate-pulse rounded w-full" />
          <div className="h-3 bg-gray-100 animate-pulse rounded w-1/2" />
        </div>
      </div>
    );
  }

  const course = data?.data?.course;

  return (
    <div className="flex items-start gap-3 sm:gap-4">
      {course?.image ? (
        <img
          src={course.image}
          alt={course.title}
          className="w-16 h-12 sm:w-20 sm:h-16 md:w-[90px] md:h-[70px] rounded-xl object-cover shrink-0"
        />
      ) : (
        <div className="w-16 h-12 sm:w-20 sm:h-16 md:w-[90px] md:h-[70px] rounded-xl bg-gray-200 shrink-0 flex items-center justify-center">
          <Loader2 size={16} className="text-gray-400" />
        </div>
      )}

      <div className="min-w-0">
        <h1 className="text-lg sm:text-xl md:text-[24px] font-medium text-gray-900 leading-tight truncate sm:whitespace-normal">
          {course?.title ?? "—"}
        </h1>
        <p className="text-[11px] sm:text-[12px] md:text-[13px] text-gray-500 mt-0.5 sm:mt-1 max-w-2xl leading-relaxed">
          {course?.description ?? ""}
        </p>
        {course?.category && (
          <span className="inline-block mt-1 text-[11px] font-medium text-[#1A3C34] bg-emerald-50 px-2 py-0.5 rounded-full">
            {course.category}
          </span>
        )}
      </div>
    </div>
  );
}
