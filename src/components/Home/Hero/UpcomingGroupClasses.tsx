// src/pages/UpcomingGroupClasses.tsx

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import CourseCard from "@/pages/CoursesPage/CourseCard";
import EnrollModal from "@/pages/CoursesPage/EnrollModal";
import {
  useGetUpcomingCoursesQuery,
  useEnrollInCourseMutation,
} from "@/redux/features/home/course/courseApi";
import { transformToUICourses } from "@/redux/features/home/course/courseUtils";
import type { UICourse } from "@/redux/features/home/course/courseTypes";

// Loading Skeleton Component
const CourseCardSkeleton = () => (
  <div className="rounded-[20px] border border-[#E7EAE9] bg-white p-6 animate-pulse">
    <div className="flex justify-between items-center mb-4">
      <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
    </div>
    <div className="h-7 bg-gray-200 rounded-lg mb-2 w-3/4"></div>
    <div className="flex items-center gap-2 mb-6">
      <div className="h-5 w-16 bg-gray-200 rounded-full"></div>
      <div className="h-5 w-12 bg-gray-200 rounded-full"></div>
    </div>
    <div className="space-y-2 mb-6">
      <div className="flex justify-between">
        <div className="h-4 w-20 bg-gray-200 rounded"></div>
        <div className="h-4 w-24 bg-gray-200 rounded"></div>
      </div>
      <div className="h-2.5 bg-gray-200 rounded-full"></div>
    </div>
    <div className="space-y-2 border-t border-neutral-100 pt-4 pb-6">
      <div className="flex justify-between">
        <div className="h-4 w-16 bg-gray-200 rounded"></div>
        <div className="h-4 w-24 bg-gray-200 rounded"></div>
      </div>
      <div className="flex justify-between">
        <div className="h-4 w-16 bg-gray-200 rounded"></div>
        <div className="h-4 w-20 bg-gray-200 rounded"></div>
      </div>
    </div>
    <div className="flex justify-between items-center pt-4 border-t border-neutral-100">
      <div>
        <div className="h-7 w-16 bg-gray-200 rounded"></div>
        <div className="h-3 w-20 bg-gray-200 rounded mt-1"></div>
      </div>
      <div className="h-10 w-28 bg-gray-200 rounded-xl"></div>
    </div>
  </div>
);

// Empty State Component
const EmptyState = () => (
  <div className="text-center py-16">
    <div className="text-6xl mb-4">📚</div>
    <h3 className="text-xl font-semibold text-neutral-800 mb-2">
      No upcoming classes available
    </h3>
    <p className="text-neutral-500">Check back later for new group classes.</p>
  </div>
);

// Main Component
export default function UpcomingGroupClasses() {
  const [selectedCourseId, setSelectedCourseId] = useState<string>("");
  const [activeCourse, setActiveCourse] = useState<UICourse | null>(null);
  const [successNotification, setSuccessNotification] = useState<string | null>(
    null,
  );
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>([]);

  // Fetch upcoming courses directly
  const {
    data: upcomingCoursesData,
    isLoading,
    isError,
    refetch: refetchCourses,
  } = useGetUpcomingCoursesQuery();

  // Enroll mutation
  const [enrollInCourse, { isLoading: isEnrolling }] =
    useEnrollInCourseMutation();

  // Transform API data to UI format
  const courses: UICourse[] = upcomingCoursesData?.data
    ? transformToUICourses(upcomingCoursesData.data)
    : [];

  const handleTriggerEnrollAction = (course: UICourse) => {
    if (enrolledCourseIds.includes(course.id)) return;
    setActiveCourse(course);
  };

  const handleConfirmEnrollment = async (
    courseId: string,
    name: string,
    email: string,
  ) => {
    try {
      const result = await enrollInCourse({ courseId }).unwrap();

      if (result.success) {
        setEnrolledCourseIds((prev) => [...prev, courseId]);
        const enrolledCourse = courses.find((course) => course.id === courseId);
        setSelectedCourseId(courseId);
        setSuccessNotification(
          `Successfully enrolled in ${enrolledCourse?.title ?? "the class"}!`,
        );
        setTimeout(() => setSuccessNotification(null), 5000);
        setActiveCourse(null);
        await refetchCourses();
      } else {
        setSuccessNotification(`Enrollment failed: ${result.message}`);
        setTimeout(() => setSuccessNotification(null), 5000);
      }
    } catch (error: any) {
      console.error("Enrollment error:", error);
      setSuccessNotification(
        error?.data?.message || "Failed to enroll in course",
      );
      setTimeout(() => setSuccessNotification(null), 5000);
    }
  };

  const isEnrolled = (courseId: string) => {
    return enrolledCourseIds.includes(courseId);
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const cardsContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.08,
      },
    },
  };

  const cardItemVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={sectionVariants}
      className="mx-auto px-3 md:px-10 xl:px-0 py-20 bg-[#E8EFE7] w-full"
    >
      <AnimatePresence>
        {successNotification && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            className={`w-full max-w-[1200px] fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-xl border ${
              successNotification.includes("Successfully")
                ? "bg-[#133c35] text-white border-emerald-800"
                : "bg-red-50 text-red-800 border-red-200"
            }`}
          >
            <span
              className={`rounded-full p-1.5 ${
                successNotification.includes("Successfully")
                  ? "bg-emerald-500"
                  : "bg-red-500"
              }`}
            >
              {successNotification.includes("Successfully") ? (
                <Check size={14} strokeWidth={3} className="text-white" />
              ) : (
                <X size={14} strokeWidth={3} className="text-white" />
              )}
            </span>
            <div className="text-sm font-semibold">{successNotification}</div>
            <button
              onClick={() => setSuccessNotification(null)}
              className="ml-auto hover:opacity-70 transition-opacity"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div variants={headerVariants} className="text-center mb-10">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">
          Upcoming Group Classes
        </h2>
        <p className="text-slate-600 text-md sm:text-lg max-w-2xl mx-auto font-medium">
          View upcoming group classes. Find and join what you want.
        </p>
      </motion.div>

      <div className="w-full max-w-[1200px] mx-auto">
        {isLoading ? (
          <motion.div
            variants={cardsContainerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
          >
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <CourseCardSkeleton key={i} />
            ))}
          </motion.div>
        ) : isError ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">⚠️</div>
            <h3 className="text-xl font-semibold text-neutral-800 mb-2">
              Failed to load courses
            </h3>
            <p className="text-neutral-500 mb-4">
              There was an error loading the courses. Please try again.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-[#0f4d3a] text-white rounded-xl hover:bg-[#0a3c2e] transition-colors"
            >
              Retry
            </button>
          </div>
        ) : courses.length === 0 ? (
          <EmptyState />
        ) : (
          <motion.div
            variants={cardsContainerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
          >
            {courses.map((course) => (
              <motion.div
                key={course.id}
                variants={cardItemVariants}
                whileHover={{ y: -2 }}
              >
                <CourseCard
                  course={course}
                  isActive={selectedCourseId === course.id}
                  isEnrolled={isEnrolled(course.id)}
                  onSelect={() => setSelectedCourseId(course.id)}
                  onEnroll={() => handleTriggerEnrollAction(course)}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <EnrollModal
        course={activeCourse}
        onClose={() => setActiveCourse(null)}
        onConfirm={handleConfirmEnrollment}
        isEnrolling={isEnrolling}
      />
    </motion.section>
  );
}

// // src/pages/UpcomingGroupClasses.tsx

// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { Check, X } from "lucide-react";
// import CourseCard from "@/pages/CoursesPage/CourseCard";
// import EnrollModal from "@/pages/CoursesPage/EnrollModal";
// import { useCourseData } from "@/redux/features/home/course/useCourseData";
// import type { UICourse } from "@/redux/features/home/course/courseTypes";

// // Loading Skeleton Component
// const CourseCardSkeleton = () => (
//   <div className="rounded-[20px] border border-[#E7EAE9] bg-white p-6 animate-pulse">
//     <div className="flex justify-between items-center mb-4">
//       <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
//     </div>
//     <div className="h-7 bg-gray-200 rounded-lg mb-2 w-3/4"></div>
//     <div className="flex items-center gap-2 mb-6">
//       <div className="h-5 w-16 bg-gray-200 rounded-full"></div>
//       <div className="h-5 w-12 bg-gray-200 rounded-full"></div>
//     </div>
//     <div className="space-y-2 mb-6">
//       <div className="flex justify-between">
//         <div className="h-4 w-20 bg-gray-200 rounded"></div>
//         <div className="h-4 w-24 bg-gray-200 rounded"></div>
//       </div>
//       <div className="h-2.5 bg-gray-200 rounded-full"></div>
//     </div>
//     <div className="space-y-2 border-t border-neutral-100 pt-4 pb-6">
//       <div className="flex justify-between">
//         <div className="h-4 w-16 bg-gray-200 rounded"></div>
//         <div className="h-4 w-24 bg-gray-200 rounded"></div>
//       </div>
//       <div className="flex justify-between">
//         <div className="h-4 w-16 bg-gray-200 rounded"></div>
//         <div className="h-4 w-20 bg-gray-200 rounded"></div>
//       </div>
//     </div>
//     <div className="flex justify-between items-center pt-4 border-t border-neutral-100">
//       <div>
//         <div className="h-7 w-16 bg-gray-200 rounded"></div>
//         <div className="h-3 w-20 bg-gray-200 rounded mt-1"></div>
//       </div>
//       <div className="h-10 w-28 bg-gray-200 rounded-xl"></div>
//     </div>
//   </div>
// );

// // Empty State Component
// const EmptyState = () => (
//   <div className="text-center py-16">
//     <div className="text-6xl mb-4">📚</div>
//     <h3 className="text-xl font-semibold text-neutral-800 mb-2">
//       No upcoming classes available
//     </h3>
//     <p className="text-neutral-500">Check back later for new group classes.</p>
//   </div>
// );

// // Main Component
// export default function UpcomingGroupClasses() {
//   const [selectedCourseId, setSelectedCourseId] = useState<string>("");
//   const [activeCourse, setActiveCourse] = useState<UICourse | null>(null);
//   const [successNotification, setSuccessNotification] = useState<string | null>(
//     null,
//   );

//   const {
//     courses,
//     isLoading,
//     isError,
//     handleEnroll,
//     isEnrolled,
//     refetchCourses,
//   } = useCourseData({
//     initialSearchTerm: "",
//     initialSubject: "All",
//     initialSort: "starting-soon",
//   });

//   const handleTriggerEnrollAction = (course: UICourse) => {
//     if (isEnrolled(course.id)) return;
//     setActiveCourse(course);
//   };

//   const handleConfirmEnrollment = async (
//     courseId: string,
//     name: string,
//     email: string,
//   ) => {
//     const result = await handleEnroll(courseId, name, email);

//     if (result.success) {
//       const enrolledCourse = courses.find((course) => course.id === courseId);
//       setSelectedCourseId(courseId);
//       setSuccessNotification(
//         `Successfully enrolled in ${enrolledCourse?.title ?? "the class"}!`,
//       );
//       setTimeout(() => setSuccessNotification(null), 5000);
//       setActiveCourse(null);
//       await refetchCourses();
//     } else {
//       setSuccessNotification(`Enrollment failed: ${result.message}`);
//       setTimeout(() => setSuccessNotification(null), 5000);
//     }
//   };

//   const sectionVariants = {
//     hidden: { opacity: 0, y: 28 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   };

//   const headerVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   };

//   const cardsContainerVariants = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: 0.12,
//         delayChildren: 0.08,
//       },
//     },
//   };

//   const cardItemVariants = {
//     hidden: { opacity: 0, y: 24, scale: 0.98 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   };

//   return (
//     <motion.section
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, amount: 0.2 }}
//       variants={sectionVariants}
//       className="mx-auto px-3 md:px-10 xl:px-0 py-20 bg-[#E8EFE7] w-full"
//     >
//       <AnimatePresence>
//         {successNotification && (
//           <motion.div
//             initial={{ opacity: 0, y: -40, scale: 0.96 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -20, scale: 0.96 }}
//             className={`w-full max-w-[1200px] fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-xl border ${
//               successNotification.includes("Successfully")
//                 ? "bg-[#133c35] text-white border-emerald-800"
//                 : "bg-red-50 text-red-800 border-red-200"
//             }`}
//           >
//             <span
//               className={`rounded-full p-1.5 ${
//                 successNotification.includes("Successfully")
//                   ? "bg-emerald-500"
//                   : "bg-red-500"
//               }`}
//             >
//               {successNotification.includes("Successfully") ? (
//                 <Check size={14} strokeWidth={3} className="text-white" />
//               ) : (
//                 <X size={14} strokeWidth={3} className="text-white" />
//               )}
//             </span>
//             <div className="text-sm font-semibold">{successNotification}</div>
//             <button
//               onClick={() => setSuccessNotification(null)}
//               className="ml-auto hover:opacity-70 transition-opacity"
//             >
//               <X size={16} />
//             </button>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <motion.div variants={headerVariants} className="text-center mb-10">
//         <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">
//           Upcoming Group Classes
//         </h2>
//         <p className="text-slate-600 text-md sm:text-lg max-w-2xl mx-auto font-medium">
//           View upcoming group classes. Find and join what you want.
//         </p>
//       </motion.div>

//       <div className="w-full max-w-[1200px] mx-auto">
//         {isLoading ? (
//           <motion.div
//             variants={cardsContainerVariants}
//             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
//           >
//             {[1, 2, 3, 4, 5, 6].map((i) => (
//               <CourseCardSkeleton key={i} />
//             ))}
//           </motion.div>
//         ) : isError ? (
//           <div className="text-center py-16">
//             <div className="text-6xl mb-4">⚠️</div>
//             <h3 className="text-xl font-semibold text-neutral-800 mb-2">
//               Failed to load courses
//             </h3>
//             <p className="text-neutral-500 mb-4">
//               There was an error loading the courses. Please try again.
//             </p>
//             <button
//               onClick={() => window.location.reload()}
//               className="px-6 py-2 bg-[#0f4d3a] text-white rounded-xl hover:bg-[#0a3c2e] transition-colors"
//             >
//               Retry
//             </button>
//           </div>
//         ) : courses.length === 0 ? (
//           <EmptyState />
//         ) : (
//           <motion.div
//             variants={cardsContainerVariants}
//             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
//           >
//             {courses.map((course) => (
//               <motion.div
//                 key={course.id}
//                 variants={cardItemVariants}
//                 whileHover={{ y: -2 }}
//               >
//                 <CourseCard
//                   course={course}
//                   isActive={selectedCourseId === course.id}
//                   isEnrolled={isEnrolled(course.id)}
//                   onSelect={() => setSelectedCourseId(course.id)}
//                   onEnroll={() => handleTriggerEnrollAction(course)}
//                 />
//               </motion.div>
//             ))}
//           </motion.div>
//         )}
//       </div>

//       <EnrollModal
//         course={activeCourse}
//         onClose={() => setActiveCourse(null)}
//         onConfirm={handleConfirmEnrollment}
//         isEnrolling={false}
//       />
//     </motion.section>
//   );
// }

// // src/pages/UpcomingGroupClasses.tsx

// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { Check, X } from "lucide-react";
// import CourseCard from "@/pages/CoursesPage/CourseCard";
// import EnrollModal from "@/pages/CoursesPage/EnrollModal";
// import { useCourseData } from "@/redux/features/home/course/useCourseData";
// import { UICourse } from "@/redux/features/home/course/courseTypes";

// // Loading Skeleton Component
// const CourseCardSkeleton = () => (
//   <div className="rounded-[20px] border border-[#E7EAE9] bg-white p-6 animate-pulse">
//     <div className="flex justify-between items-center mb-4">
//       <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
//     </div>
//     <div className="h-7 bg-gray-200 rounded-lg mb-2 w-3/4"></div>
//     <div className="flex items-center gap-2 mb-6">
//       <div className="h-5 w-16 bg-gray-200 rounded-full"></div>
//       <div className="h-5 w-12 bg-gray-200 rounded-full"></div>
//     </div>
//     <div className="space-y-2 mb-6">
//       <div className="flex justify-between">
//         <div className="h-4 w-20 bg-gray-200 rounded"></div>
//         <div className="h-4 w-24 bg-gray-200 rounded"></div>
//       </div>
//       <div className="h-2.5 bg-gray-200 rounded-full"></div>
//     </div>
//     <div className="space-y-2 border-t border-neutral-100 pt-4 pb-6">
//       <div className="flex justify-between">
//         <div className="h-4 w-16 bg-gray-200 rounded"></div>
//         <div className="h-4 w-24 bg-gray-200 rounded"></div>
//       </div>
//       <div className="flex justify-between">
//         <div className="h-4 w-16 bg-gray-200 rounded"></div>
//         <div className="h-4 w-20 bg-gray-200 rounded"></div>
//       </div>
//     </div>
//     <div className="flex justify-between items-center pt-4 border-t border-neutral-100">
//       <div>
//         <div className="h-7 w-16 bg-gray-200 rounded"></div>
//         <div className="h-3 w-20 bg-gray-200 rounded mt-1"></div>
//       </div>
//       <div className="h-10 w-28 bg-gray-200 rounded-xl"></div>
//     </div>
//   </div>
// );

// // Empty State Component
// const EmptyState = () => (
//   <div className="col-span-full text-center py-16">
//     <div className="text-6xl mb-4">📚</div>
//     <h3 className="text-xl font-semibold text-neutral-800 mb-2">
//       No courses found
//     </h3>
//     <p className="text-neutral-500">
//       Try adjusting your search or filters to find what you're looking for.
//     </p>
//   </div>
// );

// // Filter Bar Component
// interface FilterBarProps {
//   searchTerm: string;
//   onSearchChange: (value: string) => void;
//   selectedSubject: string;
//   onSubjectChange: (value: string) => void;
//   selectedSort: string;
//   onSortChange: (value: string) => void;
//   subjects: string[];
//   sortOptions: { value: string; label: string }[];
//   onReset: () => void;
// }

// const FilterBar = ({
//   searchTerm,
//   onSearchChange,
//   selectedSubject,
//   onSubjectChange,
//   selectedSort,
//   onSortChange,
//   subjects,
//   sortOptions,
//   onReset,
// }: FilterBarProps) => (
//   <div className="mb-8 space-y-4">
//     {/* Search Bar */}
//     <div className="relative max-w-md mx-auto">
//       <input
//         type="text"
//         placeholder="Search courses by title, category, or instructor..."
//         value={searchTerm}
//         onChange={(e) => onSearchChange(e.target.value)}
//         className="w-full px-4 py-3 pl-10 rounded-xl border border-neutral-200 focus:outline-none focus:border-[#0f4d3a] focus:ring-1 focus:ring-[#0f4d3a]/20 transition-all"
//       />
//       <svg
//         className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400"
//         fill="none"
//         stroke="currentColor"
//         viewBox="0 0 24 24"
//       >
//         <path
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           strokeWidth={2}
//           d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//         />
//       </svg>
//       {searchTerm && (
//         <button
//           onClick={() => onSearchChange("")}
//           className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
//         >
//           <X className="w-4 h-4" />
//         </button>
//       )}
//     </div>

//     {/* Filters Row */}
//     <div className="flex flex-wrap items-center justify-center gap-3">
//       {/* Subject Filter */}
//       <select
//         value={selectedSubject}
//         onChange={(e) => onSubjectChange(e.target.value)}
//         className="px-4 py-2 rounded-xl border border-neutral-200 text-sm font-medium bg-white focus:outline-none focus:border-[#0f4d3a] cursor-pointer"
//       >
//         {subjects.map((subject) => (
//           <option key={subject} value={subject}>
//             {subject === "All" ? "All Subjects" : subject}
//           </option>
//         ))}
//       </select>

//       {/* Sort Filter */}
//       <select
//         value={selectedSort}
//         onChange={(e) => onSortChange(e.target.value)}
//         className="px-4 py-2 rounded-xl border border-neutral-200 text-sm font-medium bg-white focus:outline-none focus:border-[#0f4d3a] cursor-pointer"
//       >
//         {sortOptions.map((option) => (
//           <option key={option.value} value={option.value}>
//             {option.label}
//           </option>
//         ))}
//       </select>

//       {/* Reset Button */}
//       {(selectedSubject !== "All" ||
//         searchTerm ||
//         selectedSort !== "starting-soon") && (
//         <button
//           onClick={onReset}
//           className="px-4 py-2 rounded-xl text-sm font-medium text-[#0f4d3a] hover:bg-[#0f4d3a]/5 transition-colors"
//         >
//           Reset Filters
//         </button>
//       )}
//     </div>
//   </div>
// );

// // Main Component
// export default function UpcomingGroupClasses() {
//   const [selectedCourseId, setSelectedCourseId] = useState<string>("");
//   const [activeCourse, setActiveCourse] = useState<UICourse | null>(null);
//   const [successNotification, setSuccessNotification] = useState<string | null>(
//     null,
//   );

//   const {
//     courses,
//     isLoading,
//     isError,
//     searchTerm,
//     setSearchTerm,
//     selectedSubject,
//     setSelectedSubject,
//     selectedSort,
//     setSelectedSort,
//     handleEnroll,
//     isEnrolled,
//     resetFilters,
//   } = useCourseData({
//     initialSearchTerm: "",
//     initialSubject: "All",
//     initialSort: "starting-soon",
//   });

//   // Get unique subjects for filter dropdown
//   const subjects = ["All", ...new Set(courses.map((c) => c.category))];

//   // Sort options
//   const sortOptions = [
//     { value: "starting-soon", label: "Starting Soon" },
//     { value: "this-week", label: "This Week" },
//     { value: "this-month", label: "This Month" },
//     { value: "all-upcoming", label: "All Upcoming" },
//   ];

//   const handleTriggerEnrollAction = (course: UICourse) => {
//     if (isEnrolled(course.id)) return;
//     setActiveCourse(course);
//   };

//   const handleConfirmEnrollment = async (
//     courseId: string,
//     name: string,
//     email: string,
//   ) => {
//     const result = await handleEnroll(courseId, name, email);

//     if (result.success) {
//       const enrolledCourse = courses.find((course) => course.id === courseId);
//       setSelectedCourseId(courseId);
//       setSuccessNotification(
//         `Successfully enrolled in ${enrolledCourse?.title ?? "the class"}!`,
//       );
//       setTimeout(() => setSuccessNotification(null), 5000);
//       setActiveCourse(null);
//     } else {
//       setSuccessNotification(`Enrollment failed: ${result.message}`);
//       setTimeout(() => setSuccessNotification(null), 5000);
//     }
//   };

//   const sectionVariants = {
//     hidden: { opacity: 0, y: 28 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   };

//   const headerVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   };

//   const cardsContainerVariants = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: 0.12,
//         delayChildren: 0.08,
//       },
//     },
//   };

//   const cardItemVariants = {
//     hidden: { opacity: 0, y: 24, scale: 0.98 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   };

//   return (
//     <motion.section
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, amount: 0.2 }}
//       variants={sectionVariants}
//       className="mx-auto px-3 md:px-10 xl:px-0 py-20 bg-[#E8EFE7] w-full"
//     >
//       <AnimatePresence>
//         {successNotification && (
//           <motion.div
//             initial={{ opacity: 0, y: -40, scale: 0.96 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -20, scale: 0.96 }}
//             className={`w-full max-w-[1200px] fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-xl border ${
//               successNotification.includes("Successfully")
//                 ? "bg-[#133c35] text-white border-emerald-800"
//                 : "bg-red-50 text-red-800 border-red-200"
//             }`}
//           >
//             <span
//               className={`rounded-full p-1.5 ${
//                 successNotification.includes("Successfully")
//                   ? "bg-emerald-500"
//                   : "bg-red-500"
//               }`}
//             >
//               {successNotification.includes("Successfully") ? (
//                 <Check size={14} strokeWidth={3} className="text-white" />
//               ) : (
//                 <X size={14} strokeWidth={3} className="text-white" />
//               )}
//             </span>
//             <div className="text-sm font-semibold">{successNotification}</div>
//             <button
//               onClick={() => setSuccessNotification(null)}
//               className="ml-auto hover:opacity-70 transition-opacity"
//             >
//               <X size={16} />
//             </button>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <motion.div variants={headerVariants} className="text-center mb-10">
//         <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">
//           Upcoming Group Classes
//         </h2>
//         <p className="text-slate-600 text-md sm:text-lg max-w-2xl mx-auto font-medium">
//           View upcoming group classes. Find and join what you want.
//         </p>
//       </motion.div>

//       <div className="w-full max-w-[1200px] mx-auto">
//         <FilterBar
//           searchTerm={searchTerm}
//           onSearchChange={setSearchTerm}
//           selectedSubject={selectedSubject}
//           onSubjectChange={setSelectedSubject}
//           selectedSort={selectedSort}
//           onSortChange={setSelectedSort}
//           subjects={subjects}
//           sortOptions={sortOptions}
//           onReset={resetFilters}
//         />

//         {isLoading ? (
//           <motion.div
//             variants={cardsContainerVariants}
//             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
//           >
//             {[1, 2, 3, 4, 5, 6].map((i) => (
//               <CourseCardSkeleton key={i} />
//             ))}
//           </motion.div>
//         ) : isError ? (
//           <div className="text-center py-16">
//             <div className="text-6xl mb-4">⚠️</div>
//             <h3 className="text-xl font-semibold text-neutral-800 mb-2">
//               Failed to load courses
//             </h3>
//             <p className="text-neutral-500 mb-4">
//               There was an error loading the courses. Please try again.
//             </p>
//             <button
//               onClick={() => window.location.reload()}
//               className="px-6 py-2 bg-[#0f4d3a] text-white rounded-xl hover:bg-[#0a3c2e] transition-colors"
//             >
//               Retry
//             </button>
//           </div>
//         ) : courses.length === 0 ? (
//           <EmptyState />
//         ) : (
//           <motion.div
//             variants={cardsContainerVariants}
//             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
//           >
//             {courses.map((course) => (
//               <motion.div
//                 key={course.id}
//                 variants={cardItemVariants}
//                 whileHover={{ y: -2 }}
//               >
//                 <CourseCard
//                   course={course}
//                   isActive={selectedCourseId === course.id}
//                   isEnrolled={isEnrolled(course.id)}
//                   onSelect={() => setSelectedCourseId(course.id)}
//                   onEnroll={() => handleTriggerEnrollAction(course)}
//                 />
//               </motion.div>
//             ))}
//           </motion.div>
//         )}
//       </div>

//       <EnrollModal
//         course={activeCourse}
//         onClose={() => setActiveCourse(null)}
//         onConfirm={handleConfirmEnrollment}
//         isEnrolling={false}
//       />
//     </motion.section>
//   );
// }

// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { Check, X } from "lucide-react";
// import CourseCard from "@/pages/CoursesPage/CourseCard";
// import EnrollModal from "@/pages/CoursesPage/EnrollModal";
// import { Course } from "@/pages/CoursesPage/types";

// const INITIAL_COURSES: Course[] = [
//   {
//     id: "1",
//     title: "Web Development Bootcamp",
//     category: "Programming",
//     instructor: "David Chen",
//     rating: 4.9,
//     enrolled: 12,
//     capacity: 15,
//     starts: "May 20, 2026",
//     startDate: "2026-05-20",
//     duration: "6 weeks",
//     durationWeeks: 6,
//     price: 108,
//   },
//   {
//     id: "2",
//     title: "AI Development",
//     category: "Programming",
//     instructor: "David Chen",
//     rating: 4.9,
//     enrolled: 4,
//     capacity: 15,
//     starts: "May 31, 2026",
//     startDate: "2026-05-31",
//     duration: "3 weeks",
//     durationWeeks: 3,
//     price: 69,
//   },
//   {
//     id: "3",
//     title: "Complex Math",
//     category: "Mathematics",
//     instructor: "John David",
//     rating: 5,
//     enrolled: 8,
//     capacity: 15,
//     starts: "May 24, 2026",
//     startDate: "2026-05-24",
//     duration: "8 weeks",
//     durationWeeks: 8,
//     price: 206,
//   },
// ];

// export default function UpcomingGroupClasses() {
//   const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
//   const [selectedCourseId, setSelectedCourseId] = useState<string>("1");
//   const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>([]);
//   const [activeCourse, setActiveCourse] = useState<Course | null>(null);
//   const [successNotification, setSuccessNotification] = useState<string | null>(
//     null,
//   );

//   const handleTriggerEnrollAction = (course: Course) => {
//     if (enrolledCourseIds.includes(course.id)) return;
//     setActiveCourse(course);
//   };

//   const handleConfirmEnrollment = (courseId: string) => {
//     setEnrolledCourseIds((prev) =>
//       prev.includes(courseId) ? prev : [...prev, courseId],
//     );
//     setCourses((prev) =>
//       prev.map((course) =>
//         course.id === courseId
//           ? {
//               ...course,
//               enrolled: Math.min(course.enrolled + 1, course.capacity),
//             }
//           : course,
//       ),
//     );

//     const enrolledCourse = courses.find((course) => course.id === courseId);
//     setSelectedCourseId(courseId);
//     setSuccessNotification(
//       `Successfully enrolled in ${enrolledCourse?.title ?? "the class"}!`,
//     );
//     setTimeout(() => setSuccessNotification(null), 5000);
//     setActiveCourse(null);
//   };

//   const sectionVariants = {
//     hidden: { opacity: 0, y: 28 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   };

//   const headerVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   };

//   const cardsContainerVariants = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: 0.12,
//         delayChildren: 0.08,
//       },
//     },
//   };

//   const cardItemVariants = {
//     hidden: { opacity: 0, y: 24, scale: 0.98 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   };

//   return (
//     <motion.section
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, amount: 0.2 }}
//       variants={sectionVariants}
//       className="mx-auto px-3 md:px-10 xl:px-0 py-20 bg-[#E8EFE7] w-full "
//     >
//       <AnimatePresence>
//         {successNotification && (
//           <motion.div
//             initial={{ opacity: 0, y: -40, scale: 0.96 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -20, scale: 0.96 }}
//             className="marker-class w-full max-w-[1200px] fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-[#133c35] text-white px-6 py-4 rounded-2xl shadow-xl border border-emerald-800"
//           >
//             <span className="bg-emerald-500 rounded-full p-1.5">
//               <Check size={14} strokeWidth={3} />
//             </span>
//             <div className="text-sm font-semibold">{successNotification}</div>
//             <button
//               onClick={() => setSuccessNotification(null)}
//               className="text-emerald-200 hover:text-white transition-colors"
//             >
//               <X size={16} />
//             </button>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <motion.div variants={headerVariants} className="text-center mb-10">
//         <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">
//           Upcoming Group Classes
//         </h2>
//         <p className="text-slate-600 text-md sm:text-lg max-w-2xl mx-auto font-medium">
//           View upcoming group classes. Find and join what you want.
//         </p>
//       </motion.div>

//       <motion.div
//         variants={cardsContainerVariants}
//         className=" w-full max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
//       >
//         {courses.map((course) => (
//           <motion.div
//             key={course.id}
//             variants={cardItemVariants}
//             whileHover={{ y: -2 }}
//           >
//             <CourseCard
//               course={course}
//               isActive={selectedCourseId === course.id}
//               isEnrolled={enrolledCourseIds.includes(course.id)}
//               onSelect={() => setSelectedCourseId(course.id)}
//               onEnroll={() => handleTriggerEnrollAction(course)}
//             />
//           </motion.div>
//         ))}
//       </motion.div>

//       <EnrollModal
//         course={activeCourse}
//         onClose={() => setActiveCourse(null)}
//         onConfirm={(courseId) => handleConfirmEnrollment(courseId)}
//       />
//     </motion.section>
//   );
// }
