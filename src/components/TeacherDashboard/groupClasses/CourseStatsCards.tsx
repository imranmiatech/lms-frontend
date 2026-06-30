import { useState, useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useGetClassMetaQuery } from "../../../redux/features/TeacherDashApi/GroupClass/classApi";

interface CourseStatsCardsProps {
  courseId: string;
}

function AnimatedNumber({
  value,
  prefix = "",
}: {
  value: number;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const increment = value / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <>
      {prefix}
      {count.toLocaleString()}
    </>
  );
}

function formatNextLessonDate(dateStr: string | undefined): string {
  if (!dateStr) return "—";
  try {
    const date = new Date(dateStr);
    const today = new Date();
    const isToday = date.toDateString() === today.toDateString();
    if (isToday) return "Today";
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  } catch {
    return "—";
  }
}

export default function CourseStatsCards({ courseId }: CourseStatsCardsProps) {
  const { data, isLoading } = useGetClassMetaQuery(courseId);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm flex items-center justify-center h-24"
          >
            <Loader2 size={20} className="animate-spin text-gray-300" />
          </div>
        ))}
      </div>
    );
  }

  const stats = data?.data;
  const enrolledStudents = stats?.enrolledStudents ?? 0;
  const totalEarning = stats?.totalEarning ?? 0;
  const nextLessonDate = formatNextLessonDate(stats?.nextLesson?.date);
  const nextLessonTitle = stats?.nextLesson?.title ?? "";

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {/* Enrolled Students */}
      <motion.div
        variants={itemVariants}
        whileHover={{
          y: -5,
          boxShadow: "0 10px 25px -5px rgba(249, 115, 22, 0.1)",
        }}
        className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm transition-all duration-300 hover:border-[#F97316]/30"
      >
        <p className="text-[12px] sm:text-[13px] text-gray-500 mb-1 sm:mb-2 font-medium">
          Enrolled Students
        </p>
        <div className="text-[24px] sm:text-[28px] md:text-[32px] font-medium text-[#F97316]">
          <AnimatedNumber value={enrolledStudents} />
        </div>
      </motion.div>

      {/* Total Earning */}
      <motion.div
        variants={itemVariants}
        whileHover={{
          y: -5,
          boxShadow: "0 10px 25px -5px rgba(22, 163, 74, 0.1)",
        }}
        className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm transition-all duration-300 hover:border-[#16A34A]/30"
      >
        <p className="text-[12px] sm:text-[13px] text-gray-500 mb-1 sm:mb-2 font-medium">
          Total Earning
        </p>
        <div className="text-[24px] sm:text-[28px] md:text-[32px] font-medium text-[#16A34A]">
          <AnimatedNumber value={totalEarning} prefix="€" />
        </div>
      </motion.div>

      {/* Next Lesson */}
      <motion.div
        variants={itemVariants}
        whileHover={{
          y: -5,
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
        }}
        className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm transition-all duration-300 hover:border-gray-400/30"
      >
        <p className="text-[12px] sm:text-[13px] text-gray-500 mb-1 sm:mb-2 font-medium">
          Next Lesson
        </p>
        <div className="flex items-baseline gap-2 flex-wrap">
          <p className="text-[24px] sm:text-[28px] md:text-[32px] font-medium text-gray-900">
            {nextLessonDate}
          </p>
          {nextLessonTitle && (
            <span className="text-[11px] sm:text-[13px] text-gray-400 font-medium truncate max-w-[140px]">
              {nextLessonTitle}
            </span>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
