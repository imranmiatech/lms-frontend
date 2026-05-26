import React from "react";
import { Course } from "./types";
import { Users, Calendar, Clock, Star, Check } from "lucide-react";
import { motion } from "framer-motion";

interface CourseCardProps {
  course: Course;
  isActive: boolean;
  isEnrolled: boolean;
  onSelect: () => void;
  onEnroll: (e: React.MouseEvent) => void;
}

export default function CourseCard({
  course,
  isActive,
  isEnrolled,
  onSelect,
  onEnroll,
}: CourseCardProps): React.JSX.Element {
  const currentStudents = isEnrolled ? course.enrolled + 1 : course.enrolled;
  const fillPercentage = (currentStudents / course.capacity) * 100;

  // Render the category pill with exact same colors from image
  const categoryStyles =
    course.category === "Programming"
      ? "bg-[#FFF0F6] text-[#D73379]"
      : "bg-[#EAF5FC] text-[#2F80ED]";

  // Soft amber/orange theme for instructor and rating pills
  const badgeStyles = "bg-[#FFF4EC] text-[#E06D1E] font-medium rounded-sm px-2 py-0.5 text-xs flex items-center gap-1";

  return (
    <motion.div
      id={`course-card-${course.id}`}
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      onClick={onSelect}
      className={`relative flex flex-col justify-between bg-white rounded-[24px] p-6 cursor-pointer select-none transition-all duration-300 ${
        isActive
          ? "border-2 border-neutral-900 shadow-xl ring-1 ring-neutral-900/10"
          : "border border-neutral-150 shadow-md shadow-neutral-100/40 hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-200/20"
      }`}
    >
      <div>
        {/* Category Pill */}
        <div className="flex justify-between items-center mb-4">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded ${categoryStyles}`}>
            {course.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl md:text-[22px] font-bold text-neutral-900 leading-tight tracking-tight mb-2 min-h-[56px] flex items-center">
          {course.title}
        </h3>

        {/* Instructor & Rating Info */}
        <div className="flex flex-wrap items-center gap-2 mb-6 text-sm text-neutral-500">
          <span>with</span>
          <span className={badgeStyles}>{course.instructor}</span>
          <span className={badgeStyles}>
            <Star className="w-3.5 h-3.5 fill-[#E06D1E] text-[#E06D1E]" />
            {course.rating}
          </span>
        </div>

        {/* Progress Tracker */}
        <div className="space-y-2 mb-6">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-1.5 font-semibold text-neutral-800">
              <Users className="w-4 h-4 text-neutral-500" />
              <span>Enrolled</span>
            </div>
            <div className="font-semibold text-neutral-800">
              {currentStudents}/{course.capacity} students
            </div>
          </div>

          {/* Progress Bar Track */}
          <div className="w-full bg-neutral-100 h-2.5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${fillPercentage}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="bg-[#0f4d3a] h-full rounded-full"
            />
          </div>
        </div>

        {/* Details Rows */}
        <div className="space-y-2 border-t border-neutral-100 pt-4 pb-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm text-neutral-500 font-medium">
              <Calendar className="w-4 h-4 text-neutral-400" />
              Starts
            </span>
            <span className="text-sm font-semibold text-neutral-800">
              {course.starts}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm text-neutral-500 font-medium">
              <Clock className="w-4 h-4 text-neutral-400" />
              Duration
            </span>
            <span className="text-sm font-semibold text-neutral-800">
              {course.duration}
            </span>
          </div>
        </div>
      </div>

      {/* Footer / Price & Action */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-neutral-100">
        <div className="flex flex-col">
          <span className="text-2xl font-extrabold text-neutral-900">
            ${course.price}
          </span>
          <span className="text-xs text-neutral-400 font-medium mt-0.5">
            Total course fee
          </span>
        </div>

        <button
          id={`enroll-btn-${course.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onEnroll(e);
          }}
          className={`px-6 py-2 rounded-xl text-sm font-semibold border transition-all duration-200 cursor-pointer ${
            isEnrolled
              ? "bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100/50"
              : "bg-white text-neutral-800 border-neutral-300 hover:bg-neutral-50 hover:border-neutral-400"
          } flex items-center gap-1.5`}
        >
          {isEnrolled ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              Enrolled
            </>
          ) : (
            "Enroll"
          )}
        </button>
      </div>
    </motion.div>
  );
}
