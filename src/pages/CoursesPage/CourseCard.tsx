// src/pages/CourseCard.tsx (Updated)

import React from "react";
import { UICourse } from "@/redux/features/home/course/courseTypes";
import { Users, Calendar, Clock, Star, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface CourseCardProps {
  course: UICourse;
  isActive: boolean;
  isEnrolled: boolean;
  onSelect: () => void;
  onEnroll: (e: React.MouseEvent) => void;
}

export default function CourseCard({
  course,
  isEnrolled,
  onSelect,
  onEnroll,
}: CourseCardProps): React.JSX.Element {
  const currentStudents = isEnrolled ? course.enrolled + 1 : course.enrolled;
  const fillPercentage = (currentStudents / course.capacity) * 100;

  const categoryStyles =
    course.category === "Programming"
      ? "bg-[#FBF1F7] text-[#D95DA3]"
      : course.category === "Mathematics"
        ? "bg-[#E9F0FC] text-[#1C73E0]"
        : "bg-[#E9F0FC] text-[#1C73E0]";

  const badgeFontStyles =
    "text-[#EC8936] text-[14px] font-normal leading-[20px] tracking-[0.224px] px-2 py-0.5 text-xs flex items-center gap-1";

  return (
    <Link to={`/course-details/${course.id}`}>
      <motion.div
        id={`course-card-${course.id}`}
        layout
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        whileHover={{ y: -4 }}
        onClick={onSelect}
        className="rounded-[20px] border border-[#E7EAE9] bg-white relative flex flex-col justify-between rounded-[24px] p-6 cursor-pointer select-none transition-all duration-300 hover:border hover:border-[#0E3128] hover:bg-white hover:shadow-[6px_8px_32px_0_rgba(14,49,40,0.26)] hover:ring-1 hover:ring-[#0E3128]"
      >
        <div>
          <div className="flex justify-between items-center mb-4">
            <span
              className={`text-[12px] font-normal leading-normal px-3 py-1 rounded-full ${categoryStyles}`}
            >
              {course.category}
            </span>
          </div>

          <h3 className="text-xl md:text-[22px] font-bold text-neutral-900 leading-tight tracking-tight mb-2 min-h-[56px] flex items-center">
            {course.title}
          </h3>

          <div className="flex flex-wrap items-center gap-2 mb-6 text-sm text-neutral-500">
            <span>with</span>
            <span className={badgeFontStyles}>{course.instructor}</span>
            <span
              className={`${badgeFontStyles} rounded-full border border-[rgba(240,165,53,0.3)] bg-[rgba(240,165,53,0.2)]`}
            >
              <Star className="w-3.5 h-3.5 fill-[#E06D1E] text-[#E06D1E]" />
              {course.rating}
            </span>
          </div>

          <div className="space-y-2 mb-6">
            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-1.5 font-semibold text-neutral-800">
                <Users className="w-4 h-4 text-[#2F343A] text-[12px] font-normal leading-normal" />
                <span>Enrolled</span>
              </div>
              <div className="text-[#2F343A] text-[14px] font-medium leading-[20px] tracking-[0.224px]">
                {currentStudents}/{course.capacity} students
              </div>
            </div>

            <div className="w-full bg-neutral-100 h-2.5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${fillPercentage}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="bg-[#0f4d3a] h-full rounded-full"
              />
            </div>
          </div>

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
              e.preventDefault();
              e.stopPropagation();
              onEnroll(e);
            }}
            className={`rounded-[12px] border border-[#121417] text-[#121417] text-center text-[16px] font-medium leading-[150%] tracking-[0.08px] w-full max-w-[160px] px-6 py-2 text-center border transition-all duration-200 cursor-pointer ${
              isEnrolled
                ? "bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100/50"
                : "bg-white text-neutral-800 border-neutral-300 hover:bg-neutral-50 hover:border-neutral-400"
            } flex items-center justify-center gap-1.5`}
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
    </Link>
  );
}

// import React from "react";
// import { Course } from "./types";
// import { Users, Calendar, Clock, Star, Check } from "lucide-react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";

// interface CourseCardProps {
//   course: Course;
//   isActive: boolean;
//   isEnrolled: boolean;
//   onSelect: () => void;
//   onEnroll: (e: React.MouseEvent) => void;
// }

// export default function CourseCard({
//   course,
//   // isActive,
//   isEnrolled,
//   onSelect,
//   onEnroll,
// }: CourseCardProps): React.JSX.Element {
//   const currentStudents = isEnrolled ? course.enrolled + 1 : course.enrolled;
//   const fillPercentage = (currentStudents / course.capacity) * 100;

//   // Render the category pill with exact same colors from image
//   const categoryStyles =
//     course.category === "Programming"
//       ? "bg-[#FBF1F7] text-[#D95DA3]"
//       : course.category === "Mathematics"
//         ? "bg-[#E9F0FC] text-[#1C73E0]"
//         : "bg-[#E9F0FC] text-[#1C73E0]"

//   // Soft amber/orange theme for instructor and rating pills
//   const badgeFontStyles = "text-[#EC8936] text-[14px] font-normal leading-[20px] tracking-[0.224px] px-2 py-0.5 text-xs flex items-center gap-1";

//   return (
//     <Link to={`/course-details`}>
//        <motion.div
//       id={`course-card-${course.id}`}
//       layout
//       initial={{ opacity: 0, y: 15 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, scale: 0.95 }}
//       whileHover={{ y: -4 }}
//       onClick={onSelect}
//       className={`rounded-[20px] border border-[#E7EAE9] bg-white  | relative flex flex-col justify-between bg-white rounded-[24px] p-6 cursor-pointer select-none transition-all duration-300 hover:border hover:border-[#0E3128] hover:bg-white hover:shadow-[6px_8px_32px_0_rgba(14,49,40,0.26)] hover:ring-1 hover:ring-[#0E3128] `}
//     >
//       <div>
//         {/* Category Pill */}
//         <div className="flex justify-between items-center mb-4">
//           <span className={`text-[12px] font-normal leading-normal px-3 py-1 rounded-full ${categoryStyles}`}>
//             {course.category}
//           </span>
//         </div>

//         {/* Title */}
//         <h3 className="text-xl md:text-[22px] font-bold text-neutral-900 leading-tight tracking-tight mb-2 min-h-[56px] flex items-center">
//           {course.title}
//         </h3>

//         {/* Instructor & Rating Info */}
//         <div className="flex flex-wrap items-center gap-2 mb-6 text-sm text-neutral-500">
//           <span>with</span>
//           <span className={badgeFontStyles}>{course.instructor}</span>
//           <span className={`${badgeFontStyles} rounded-full border border-[rgba(240,165,53,0.3)] bg-[rgba(240,165,53,0.2)]`}>
//             <Star className="w-3.5 h-3.5 fill-[#E06D1E] text-[#E06D1E]" />
//             {course.rating}
//           </span>
//         </div>

//         {/* Progress Tracker */}
//         <div className="space-y-2 mb-6">
//           <div className="flex justify-between items-center text-sm">
//             <div className="flex items-center gap-1.5 font-semibold text-neutral-800">
//               <Users className="w-4 h-4 text-[#2F343A] text-[12px] font-normal leading-normal" />
//               <span>Enrolled</span>
//             </div>
//             <div className="text-[#2F343A] text-[14px] font-medium leading-[20px] tracking-[0.224px]">
//               {currentStudents}/{course.capacity} students
//             </div>
//           </div>

//           {/* Progress Bar Track */}
//           <div className="w-full bg-neutral-100 h-2.5 rounded-full overflow-hidden">
//             <motion.div
//               initial={{ width: 0 }}
//               animate={{ width: `${fillPercentage}%` }}
//               transition={{ duration: 0.8, ease: "easeOut" }}
//               className="bg-[#0f4d3a] h-full rounded-full"
//             />
//           </div>
//         </div>

//         {/* Details Rows */}
//         <div className="space-y-2 border-t border-neutral-100 pt-4 pb-6">
//           <div className="flex items-center justify-between">
//             <span className="flex items-center gap-2 text-sm text-neutral-500 font-medium">
//               <Calendar className="w-4 h-4 text-neutral-400" />
//               Starts
//             </span>
//             <span className="text-sm font-semibold text-neutral-800">
//               {course.starts}
//             </span>
//           </div>
//           <div className="flex items-center justify-between">
//             <span className="flex items-center gap-2 text-sm text-neutral-500 font-medium">
//               <Clock className="w-4 h-4 text-neutral-400" />
//               Duration
//             </span>
//             <span className="text-sm font-semibold text-neutral-800">
//               {course.duration}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Footer / Price & Action */}
//       <div className="flex items-center justify-between mt-auto pt-4 border-t border-neutral-100">
//         <div className="flex flex-col">
//           <span className="text-2xl font-extrabold text-neutral-900">
//             ${course.price}
//           </span>
//           <span className="text-xs text-neutral-400 font-medium mt-0.5">
//             Total course fee
//           </span>
//         </div>

//         <button
//           id={`enroll-btn-${course.id}`}
//           onClick={(e) => {
//             e.preventDefault();
//             e.stopPropagation();
//             onEnroll(e);
//           }}
//           className={`rounded-[12px] border border-[#121417] text-[#121417] text-center text-[16px] font-medium leading-[150%] tracking-[0.08px] |  w-full max-w-[160px] px-6 py-2 text-center   border transition-all duration-200 cursor-pointer ${
//             isEnrolled
//               ? "bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100/50"
//               : "bg-white text-neutral-800 border-neutral-300 hover:bg-neutral-50 hover:border-neutral-400"
//           } flex items-center justify-center gap-1.5`}
//         >
//           {isEnrolled ? (
//             <>
//               <Check className="w-4 h-4 text-emerald-600" />
//               Enrolled
//             </>
//           ) : (
//             "Enroll"
//           )}
//         </button>
//       </div>
//     </motion.div>

//     </Link>

//   );
// }
