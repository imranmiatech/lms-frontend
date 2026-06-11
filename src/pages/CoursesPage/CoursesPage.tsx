// src/pages/ClassesCoursesPage.tsx (Updated)

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCcw } from "lucide-react";
import CourseCard from "./CourseCard";
import FilterBar from "./FilterBar";
import EnrollModal from "./EnrollModal";
import { useCourseData } from "@/redux/features/home/course/useCourseData";
import { UICourse } from "@/redux/features/home/course/courseTypes";
import { Link } from "react-router-dom";

export default function ClassesCoursesPage() {
  const [selectedCourseId, setSelectedCourseId] = useState<string>("");
  const [currentActiveModal, setCurrentActiveModal] = useState<UICourse | null>(
    null,
  );

  const {
    courses,
    isLoading,
    isError,
    error,
    searchTerm,
    selectedSubject,
    selectedSort,
    isEnrolling,
    setSearchTerm,
    setSelectedSubject,
    setSelectedSort,
    handleEnroll,
    isEnrolled,
    resetFilters,
  } = useCourseData();

  const handleConfirmEnrollment = async (
    courseId: string,
    name: string,
    email: string,
  ) => {
    const result = await handleEnroll(courseId, name, email);
    if (result.success) {
      setCurrentActiveModal(null);
    } else {
      // Show error toast or alert
      alert(result.message);
    }
  };

  const handleTriggerEnrollAction = (course: UICourse) => {
    if (isEnrolled(course.id)) {
      // Optionally handle unenroll if needed
      return;
    }
    setCurrentActiveModal(course);
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.06,
      },
    },
  };

  const cardItemVariants = {
    hidden: { opacity: 0, y: 22, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="pt-32 pb-12 px-4 sm:px-0 max-w-7xl mx-auto">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0f4d3a]"></div>
        </div>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="pt-32 pb-12 px-4 sm:px-0 max-w-7xl mx-auto">
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
          <div className="p-4 bg-red-50 text-red-500 rounded-2xl mb-4">
            <RefreshCcw className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-neutral-800">
            Failed to Load Courses
          </h3>
          <p className="text-sm text-neutral-400 font-medium mt-1 mb-6">
            {error && "message" in error
              ? error.message
              : "Please try again later"}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 bg-neutral-900 text-white font-bold text-xs rounded-xl tracking-wider uppercase hover:bg-neutral-800 shadow-md cursor-pointer transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      key="page-courses"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
      className="pt-32 pb-12 px-4 sm:px-4 space-y-6 max-w-7xl mx-auto"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.45 }}
        variants={sectionVariants}
        className="space-y-2"
      >
        <h1 className="text-[#121417] text-[48px] font-medium leading-[130%] tracking-tight leading-tight">
          Group Classes & Courses
        </h1>
        <p className="text-[#2F343A] text-[18px] font-normal leading-[140%] tracking-[0.09px] text-neutral-500 font-medium md:text-base text-sm">
          Join live group classes and learn together with others
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={sectionVariants}
      >
        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedSubject={selectedSubject}
          onSubjectChange={setSelectedSubject}
          selectedSort={selectedSort}
          onSortChange={setSelectedSort}
        />
      </motion.div>

      <div className="min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {courses.length > 0 ? (
            <motion.div
              layout
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pb-[100px]"
            >
              {courses.map((course) => (
                <motion.div
                  key={course.id}
                  variants={cardItemVariants}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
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
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center py-20 text-center max-w-md mx-auto"
            >
              <div className="p-4 bg-neutral-100 text-neutral-400 rounded-2xl mb-4">
                <RefreshCcw className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-neutral-800">
                No courses match your filter
              </h3>
              <p className="text-sm text-neutral-400 font-medium mt-1 mb-6">
                Try adjusting your search terms or selecting a different subject
                filter.
              </p>
              <button
                id="reset-all-filters-btn"
                onClick={resetFilters}
                className="px-5 py-2.5 bg-neutral-900 text-white font-bold text-xs rounded-xl tracking-wider uppercase hover:bg-neutral-800 shadow-md cursor-pointer transition"
              >
                Reset all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="py-[40px] px-[48px]"
        >
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-[#2e7a40] via-[#1c662e] to-[#0e4f1f] border border-emerald-950/10 py-16 px-6 sm:px-12 text-center shadow-xl space-y-6 sm:space-y-8"
          >
            <motion.div
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              className="relative z-10 max-w-2xl mx-auto space-y-3"
            >
              <h2 className="text-3xl sm:text-4xl md:text-[38px] font-extrabold text-white tracking-tight leading-none">
                Can't Find the Right Course?
              </h2>
              <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-xl mx-auto font-medium">
                Request a custom group class or suggest a new topic you'd like
                to learn
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="relative z-10 flex items-center justify-center"
            >
              <Link to="/contact">
                <motion.button
                  id="cta-contact-us-btn"
                  className="px-8 py-3.5 bg-[#ccf347] hover:bg-[#bde838] text-[#0c4030] font-bold text-[15px] rounded-xl tracking-tight shadow-md hover:shadow-emerald-950/20 active:scale-98 transition duration-150 cursor-pointer text-center"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact with us
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <EnrollModal
        course={currentActiveModal}
        onClose={() => setCurrentActiveModal(null)}
        onConfirm={handleConfirmEnrollment}
        isEnrolling={isEnrolling}
      />
    </motion.div>
  );
}

// import { useMemo, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { RefreshCcw } from "lucide-react";
// import CourseCard from "./CourseCard";
// import FilterBar from "./FilterBar";
// import EnrollModal from "./EnrollModal";
// import { Course, SubjectFilter, SortOption } from "./types";

// const INITIAL_COURSES: Course[] = [
//   {
//     id: "course-1",
//     title: "Web Development Bootcamp",
//     category: "Programming",
//     instructor: "David Chen",
//     rating: 4.9,
//     starts: "May 20, 2026",
//     startDate: "2026-05-20",
//     duration: "6 weeks",
//     durationWeeks: 6,
//     enrolled: 12,
//     capacity: 15,
//     price: 108,
//     timeSlot: "Today, 3:00 pm",
//     durationMin: "60 min",
//     schedule: "Tue & Thu • 6:00 PM – 8:00 PM (EDT)",
//     language: "English",
//     features: ["8 live sessions per week", "Certificate of completion"],
//   },
//   {
//     id: "course-2",
//     title: "Complex Math",
//     category: "Mathematics",
//     instructor: "John David",
//     rating: 5,
//     starts: "May 24, 2026",
//     startDate: "2026-05-24",
//     duration: "8 weeks",
//     durationWeeks: 8,
//     enrolled: 8,
//     capacity: 15,
//     price: 206,
//     timeSlot: "Today, 4:30 pm",
//     durationMin: "90 min",
//     schedule: "Mon & Wed • 4:00 PM – 5:30 PM (EST)",
//     language: "English",
//     features: [
//       "6 interactive session hours weekly",
//       "Advanced workbook & PDF problems",
//     ],
//   },
//   {
//     id: "course-3",
//     title: "JavaScript Advanced Concepts",
//     category: "Programming",
//     instructor: "David Chen",
//     rating: 4.9,
//     starts: "May 31, 2026",
//     startDate: "2026-05-31",
//     duration: "3 weeks",
//     durationWeeks: 3,
//     enrolled: 4,
//     capacity: 15,
//     price: 69,
//   },
//   {
//     id: "course-4",
//     title: "Data Structures & Algorithms Interview Prep",
//     category: "Programming",
//     instructor: "Sarah Mitchell",
//     rating: 4.8,
//     starts: "June 5, 2026",
//     startDate: "2026-06-05",
//     duration: "5 weeks",
//     durationWeeks: 5,
//     enrolled: 10,
//     capacity: 18,
//     price: 149,
//     timeSlot: "Mon & Wed, 7:00 pm",
//     durationMin: "75 min",
//     schedule: "Mon & Wed • 7:00 PM – 8:15 PM (EDT)",
//     language: "English",
//     features: ["Mock interview sessions", "LeetCode problem roadmap"],
//   },
//   {
//     id: "course-5",
//     title: "Linear Algebra for AI & Machine Learning",
//     category: "Mathematics",
//     instructor: "Dr. Elena Park",
//     rating: 4.9,
//     starts: "June 10, 2026",
//     startDate: "2026-06-10",
//     duration: "7 weeks",
//     durationWeeks: 7,
//     enrolled: 7,
//     capacity: 16,
//     price: 189,
//     timeSlot: "Tue & Thu, 5:30 pm",
//     durationMin: "90 min",
//     schedule: "Tue & Thu • 5:30 PM – 7:00 PM (EDT)",
//     language: "English",
//     features: ["Practical ML-focused exercises", "Weekly live Q&A"],
//   },
//   {
//     id: "course-6",
//     title: "Python for Automation in Real Projects",
//     category: "Programming",
//     instructor: "Michael Torres",
//     rating: 4.7,
//     starts: "June 15, 2026",
//     startDate: "2026-06-15",
//     duration: "4 weeks",
//     durationWeeks: 4,
//     enrolled: 5,
//     capacity: 14,
//     price: 129,
//     timeSlot: "Sat, 11:00 am",
//     durationMin: "120 min",
//     schedule: "Saturday • 11:00 AM – 1:00 PM (EDT)",
//     language: "English",
//     features: ["Automation templates", "Capstone mini project"],
//   },
// ];

// export default function ClassesCoursesPage() {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedSubject, setSelectedSubject] = useState<SubjectFilter>("All");
//   const [selectedSort, setSelectedSort] = useState<SortOption>("starting-soon");
//   const [selectedCourseId, setSelectedCourseId] = useState<string>("course-1");
//   const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>([]);
//   const [currentActiveModal, setCurrentActiveModal] = useState<Course | null>(
//     null,
//   );

//   const processedCourses = useMemo(() => {
//     let list = [...INITIAL_COURSES];

//     if (selectedSubject !== "All") {
//       list = list.filter((c) => c.category === selectedSubject);
//     }

//     if (searchTerm.trim()) {
//       const qs = searchTerm.toLowerCase();
//       list = list.filter(
//         (c) =>
//           c.title.toLowerCase().includes(qs) ||
//           c.category.toLowerCase().includes(qs) ||
//           c.instructor.toLowerCase().includes(qs),
//       );
//     }

//     list.sort((a, b) => {
//       if (selectedSort === "starting-soon")
//         return (
//           new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
//         );
//       if (selectedSort === "this-week") {
//         const now = new Date();
//         const weekFromNow = new Date(now);
//         weekFromNow.setDate(now.getDate() + 7);
//         const aInWeek = new Date(a.startDate) <= weekFromNow ? 0 : 1;
//         const bInWeek = new Date(b.startDate) <= weekFromNow ? 0 : 1;
//         if (aInWeek !== bInWeek) return aInWeek - bInWeek;
//         return (
//           new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
//         );
//       }
//       if (selectedSort === "this-month") {
//         const now = new Date();
//         const monthFromNow = new Date(now);
//         monthFromNow.setMonth(now.getMonth() + 1);
//         const aInMonth = new Date(a.startDate) <= monthFromNow ? 0 : 1;
//         const bInMonth = new Date(b.startDate) <= monthFromNow ? 0 : 1;
//         if (aInMonth !== bInMonth) return aInMonth - bInMonth;
//         return (
//           new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
//         );
//       }
//       return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
//     });

//     return list;
//   }, [searchTerm, selectedSubject, selectedSort, enrolledCourseIds]);

//   const handleConfirmEnrollment = (courseId: string) => {
//     setEnrolledCourseIds((prev) =>
//       prev.includes(courseId) ? prev : [...prev, courseId],
//     );
//     setCurrentActiveModal(null);
//   };

//   const handleTriggerEnrollAction = (course: Course) => {
//     if (enrolledCourseIds.includes(course.id)) {
//       setEnrolledCourseIds((prev) => prev.filter((id) => id !== course.id));
//       return;
//     }
//     setCurrentActiveModal(course);
//   };

//   const handleResetFilters = () => {
//     setSearchTerm("");
//     setSelectedSubject("All");
//     setSelectedSort("starting-soon");
//   };

//   const sectionVariants = {
//     hidden: { opacity: 0, y: 24 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   };

//   const staggerContainer = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: 0.08,
//         delayChildren: 0.06,
//       },
//     },
//   };

//   const cardItemVariants = {
//     hidden: { opacity: 0, y: 22, scale: 0.98 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   };

//   return (
//     <motion.div
//       key="page-courses"
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, y: -10 }}
//       transition={{ duration: 0.25 }}
//       className="pt-32 pb-12 px-4 sm:px-0 space-y-6 max-w-7xl mx-auto"
//     >
//       <motion.div
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.45 }}
//         variants={sectionVariants}
//         className="space-y-2"
//       >
//         <h1 className="text-[#121417] text-[48px] font-medium leading-[130%] | tracking-tight leading-tight">
//           Group Classes & Courses
//         </h1>
//         <p className="text-[#2F343A] text-[18px] font-normal leading-[140%] tracking-[0.09px] |  text-neutral-500 font-medium md:text-base text-sm makrer">
//           Join live group classes and learn together with others
//         </p>
//       </motion.div>

//       <motion.div
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.4 }}
//         variants={sectionVariants}
//       >
//         <FilterBar
//           searchTerm={searchTerm}
//           onSearchChange={setSearchTerm}
//           selectedSubject={selectedSubject}
//           onSubjectChange={setSelectedSubject}
//           selectedSort={selectedSort}
//           onSortChange={setSelectedSort}
//         />
//       </motion.div>

//       <div className="min-h-[400px]">
//         <AnimatePresence mode="popLayout">
//           {processedCourses.length > 0 ? (
//             <motion.div
//               layout
//               variants={staggerContainer}
//               initial="hidden"
//               animate="visible"
//               className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pb-[100px]"
//             >
//               {processedCourses.map((course) => (
//                 <motion.div
//                   key={course.id}
//                   variants={cardItemVariants}
//                   whileHover={{ y: -3 }}
//                   transition={{ duration: 0.2 }}
//                 >
//                   <CourseCard
//                     course={course}
//                     isActive={selectedCourseId === course.id}
//                     isEnrolled={enrolledCourseIds.includes(course.id)}
//                     onSelect={() => setSelectedCourseId(course.id)}
//                     onEnroll={() => handleTriggerEnrollAction(course)}
//                   />
//                 </motion.div>
//               ))}
//             </motion.div>
//           ) : (
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0, scale: 0.95 }}
//               className="flex flex-col items-center justify-center py-20 text-center max-w-md mx-auto"
//             >
//               <div className="p-4 bg-neutral-100 text-neutral-400 rounded-2xl mb-4">
//                 <RefreshCcw className="w-8 h-8" />
//               </div>
//               <h3 className="text-lg font-bold text-neutral-800">
//                 No courses match your filter
//               </h3>
//               <p className="text-sm text-neutral-400 font-medium mt-1 mb-6">
//                 Try adjusting your search terms or selecting a different subject
//                 filter.
//               </p>
//               <button
//                 id="reset-all-filters-btn"
//                 onClick={handleResetFilters}
//                 className="px-5 py-2.5 bg-neutral-900 text-white font-bold text-xs rounded-xl tracking-wider uppercase hover:bg-neutral-800 shadow-md cursor-pointer transition"
//               >
//                 Reset all filters
//               </button>
//             </motion.div>
//           )}
//           <motion.div
//             initial={{ opacity: 0, y: 26 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, amount: 0.25 }}
//             transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
//             className="py-[40px] px-[48px]"
//           >
//             <motion.div
//               whileHover={{ y: -2 }}
//               transition={{ duration: 0.2 }}
//               className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-[#2e7a40] via-[#1c662e] to-[#0e4f1f] border border-emerald-950/10 py-16 px-6 sm:px-12 text-center shadow-xl space-y-6 sm:space-y-8 | bg-[url('/src/assets/fa2dbce137bf82ba7e694bdef70d4441ef409789.jpg')] bg-no-repeat bg-[length:-100%_-169.75%]  bg-[color:lightgray]"
//             >
//               {/* Inner Content Block */}
//               <motion.div
//                 variants={sectionVariants}
//                 initial="hidden"
//                 whileInView="visible"
//                 viewport={{ once: true, amount: 0.5 }}
//                 className="relative z-10 max-w-2xl mx-auto space-y-3"
//               >
//                 <h2 className="text-3xl sm:text-4xl md:text-[38px] font-extrabold text-white tracking-tight leading-none">
//                   Can't Find the Right Course?
//                 </h2>
//                 <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-xl mx-auto font-medium">
//                   Request a custom group class or suggest a new topic you'd like
//                   to learn
//                 </p>
//               </motion.div>

//               {/* Primary Button CTA wrapper */}
//               <motion.div
//                 initial={{ opacity: 0, y: 12 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, amount: 0.7 }}
//                 transition={{ delay: 0.1, duration: 0.4 }}
//                 className="relative z-10 flex items-center justify-center"
//               >
//                 <motion.button
//                   id="cta-contact-us-btn"
//                   // onClick={() => navigate("/contact")}
//                   className="px-8 py-3.5 bg-[#ccf347] hover:bg-[#bde838] text-[#0c4030] font-bold text-[15px] rounded-xl tracking-tight shadow-md hover:shadow-emerald-950/20 active:scale-98 transition duration-150 cursor-pointer text-center"
//                   whileHover={{ scale: 1.03 }}
//                   whileTap={{ scale: 0.98 }}
//                 >
//                   Contact with us
//                 </motion.button>
//               </motion.div>
//             </motion.div>
//           </motion.div>
//         </AnimatePresence>
//       </div>

//       <EnrollModal
//         course={currentActiveModal}
//         onClose={() => setCurrentActiveModal(null)}
//         onConfirm={handleConfirmEnrollment}
//       />
//     </motion.div>
//   );
// }
