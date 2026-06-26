// src/pages/ClassesCoursesPage.tsx (Updated)

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCcw } from "lucide-react";
import CourseCard from "./CourseCard";
import FilterBar from "./FilterBar";
import EnrollModal from "./EnrollModal";
import { useCourseData } from "@/redux/features/home/course/useCourseData";
import { UICourse } from "@/redux/features/home/course/courseTypes";
import { Link } from "react-router-dom";
import ctaBg from "@/assets/fa2dbce137bf82ba7e694bdef70d4441ef409789.jpg";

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

  const [visibleCount, setVisibleCount] = useState(15);

  // Reset visible count to 15 when search/filters change
  useEffect(() => {
    setVisibleCount(15);
  }, [searchTerm, selectedSubject, selectedSort]);

  const visibleCourses = courses.slice(0, visibleCount);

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

  // const cardItemVariants = {
  //   hidden: { opacity: 0, y: 22, scale: 0.98 },
  //   visible: {
  //     opacity: 1,
  //     y: 0,
  //     scale: 1,
  //     transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
  //   },
  // };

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
            <>
              <motion.div
                layout
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pb-[60px]"
              >
                {visibleCourses.map((course) => (
                  <motion.div
                    key={course.id}
                    layout
                    initial={{ opacity: 0, y: 32, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.97 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -5 }}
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
              {visibleCount < courses.length && (
                <div className="flex justify-center pb-[80px]">
                  <motion.button
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    className="px-8 py-3.5 bg-[#0f4d3a] hover:bg-[#0a3c2e] text-white font-bold text-[15px] rounded-xl tracking-tight shadow-md hover:shadow-emerald-950/20 cursor-pointer text-center"
                  >
                    View More Courses ({courses.length - visibleCount}{" "}
                    remaining)
                  </motion.button>
                </div>
              )}
            </>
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
            style={{
              backgroundImage: `url(${ctaBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className="relative overflow-hidden rounded-[40px] border border-emerald-950/10 py-16 px-6 sm:px-12 text-center shadow-xl space-y-6 sm:space-y-8"
          >
            <motion.div
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              className="relative z-10 max-w-2xl mx-auto space-y-4"
            >
              <h2 className="text-[32px] sm:text-[40px] font-medium text-white tracking-tight leading-tight">
                Can't Find the Right Course?
              </h2>
              <p className="text-[15px] sm:text-[16px] text-white/90 leading-relaxed max-w-xl mx-auto">
                Request a custom group class or suggest a new topic you'd like
                to learn
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.7 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="relative z-10 flex items-center justify-center pt-2"
            >
              <Link to="/contact">
                <motion.button
                  id="cta-contact-us-btn"
                  className="px-10 py-3.5 bg-[#d4fc46] hover:bg-[#c3ec33] text-[#0e3128] font-medium text-[15px] rounded-xl shadow-md transition-colors cursor-pointer text-center"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact us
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
