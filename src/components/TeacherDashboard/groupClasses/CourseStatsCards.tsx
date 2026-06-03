import React, { useState, useEffect } from "react";
import { motion, Variants } from "framer-motion";

interface CourseStatsCardsProps {
  enrolledStudents: number;
  totalEarning: number;
  nextLesson: string;
}

// ১. সংখ্যা অ্যানিমেশনের জন্য একটি ছোট কম্পোনেন্ট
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
    const duration = 1000; // ১ সেকেন্ডের মধ্যে অ্যানিমেশন শেষ হবে
    const increment = value / (duration / 16); // ১৬মি.সে. পর পর কতটুকু বাড়বে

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

export default function CourseStatsCards({
  enrolledStudents,
  totalEarning,
  nextLesson,
}: CourseStatsCardsProps) {
  // কন্টেইনার এবং আইটেম ভেরিয়েন্ট (অ্যানিমেশনের জন্য)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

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
          <AnimatedNumber value={totalEarning} prefix="$" />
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
        <div className="flex items-baseline gap-2">
          <p className="text-[24px] sm:text-[28px] md:text-[32px] font-medium text-gray-900">
            {nextLesson}
          </p>
          <span className="text-[11px] sm:text-[13px] text-gray-400 font-medium">
            /Today
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
