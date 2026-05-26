interface CourseStatsCardsProps {
  enrolledStudents: number;
  totalEarning: number;
  nextLesson: string;
}

export default function CourseStatsCards({
  enrolledStudents,
  totalEarning,
  nextLesson,
}: CourseStatsCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Enrolled Students */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5">
        <p className="text-[13px] text-gray-500 mb-2">Enrolled Students</p>
        <p className="text-[32px] font-bold text-[#F97316]">
          {enrolledStudents}
        </p>
      </div>

      {/* Total Earning */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5">
        <p className="text-[13px] text-gray-500 mb-2">Total Earning</p>
        <p className="text-[32px] font-bold text-[#16A34A]">
          ${totalEarning.toLocaleString()}
        </p>
      </div>

      {/* Next Lesson */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5">
        <p className="text-[13px] text-gray-500 mb-2">Next Lesson</p>
        <div className="flex items-baseline gap-2">
          <p className="text-[32px] font-bold text-gray-900">{nextLesson}</p>
          <span className="text-[13px] text-gray-400">/Today</span>
        </div>
      </div>
    </div>
  );
}
