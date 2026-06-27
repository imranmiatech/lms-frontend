// src/pages/UpcomingGroupClasses.tsx

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import CourseCard from "@/pages/CoursesPage/CourseCard";
import EnrollModal from "@/pages/CoursesPage/EnrollModal";
import {
  useGetUpcomingCoursesQuery,
  useCreateCheckoutCourseSessionMutation,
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
  const [enrolledCourseIds] = useState<string[]>([]);
  const [visibleCount, setVisibleCount] = useState<number>(12);

  // Fetch upcoming courses directly
  const {
    data: upcomingCoursesData,
    isLoading,
    isError,
  } = useGetUpcomingCoursesQuery();

  // Create checkout session mutation
  const [createCheckoutSession, { isLoading: isEnrolling }] =
    useCreateCheckoutCourseSessionMutation();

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
    _name: string,
    _email: string,
  ) => {
    try {
      const result = await createCheckoutSession({ courseId }).unwrap();

      if (result.success && result.data?.url) {
        window.location.href = result.data.url;
      } else {
        setSuccessNotification(result.message || "Failed to create checkout session");
        setTimeout(() => setSuccessNotification(null), 5000);
      }
    } catch (error: any) {
      console.error("Payment session creation error:", error);
      setSuccessNotification(
        error?.data?.message || "Failed to initiate payment",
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

  // const cardItemVariants = {
  //   hidden: { opacity: 0, y: 24, scale: 0.98 },
  //   visible: {
  //     opacity: 1,
  //     y: 0,
  //     scale: 1,
  //     transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
  //   },
  // };

  return (
    <motion.section
      id="upcoming-group-classes"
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
        <h2 className="text-[#121417] text-[48px] font-medium leading-[130%] tracking-tight leading-tight mb-6">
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
              className="px-6 py-2 bg-[#0f4d3a] text-white rounded-xl hover:bg-[#0a3c2e] transition-colors cursor-pointer"
            >
              Retry
            </button>
          </div>
        ) : courses.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <motion.div
              variants={cardsContainerVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
            >
              {courses.slice(0, visibleCount).map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                    delay: index < 12 ? index * 0.05 : (index - 12) * 0.05,
                  }}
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
            
            {courses.length > visibleCount && (
              <div className="flex justify-center mt-12">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="bg-[#0f4d3a] hover:bg-[#0a3c2e] text-white px-8 py-3.5 rounded-xl font-semibold text-[15px] transition shadow-md cursor-pointer"
                >
                  View All Group Classes
                </button>
              </div>
            )}
          </>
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

