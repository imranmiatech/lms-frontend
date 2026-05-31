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
    /* 
       Layout logic:
       - grid-cols-1: মোবাইলে ১টি (১০০% উইডথ)
       - md:grid-cols-2: ট্যাবলেটে ২টি (৩য় কার্ডটি ২য় লাইনে বাম পাশে থাকবে)
       - lg:grid-cols-3: লার্জ স্ক্রিনে ৩টি পাশাপাশি
    */
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Enrolled Students */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm">
        <p className="text-[12px] sm:text-[13px] text-gray-500 mb-1 sm:mb-2 font-medium">
          Enrolled Students
        </p>
        <p className="text-[24px] sm:text-[28px] md:text-[32px] font-bold text-[#F97316]">
          {enrolledStudents}
        </p>
      </div>

      {/* Total Earning */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm">
        <p className="text-[12px] sm:text-[13px] text-gray-500 mb-1 sm:mb-2 font-medium">
          Total Earning
        </p>
        <p className="text-[24px] sm:text-[28px] md:text-[32px] font-bold text-[#16A34A]">
          ${totalEarning.toLocaleString()}
        </p>
      </div>

      {/* Next Lesson */}
      {/* md:col-span-2 বা এই জাতীয় কোনো ক্লাস রাখা হয়নি যাতে এটি স্বাভাবিক ১টি কলামের জায়গা নেয় */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm">
        <p className="text-[12px] sm:text-[13px] text-gray-500 mb-1 sm:mb-2 font-medium">
          Next Lesson
        </p>
        <div className="flex items-baseline gap-2">
          <p className="text-[24px] sm:text-[28px] md:text-[32px] font-bold text-gray-900">
            {nextLesson}
          </p>
          <span className="text-[11px] sm:text-[13px] text-gray-400 font-medium">
            /Today
          </span>
        </div>
      </div>
    </div>
  );
}
