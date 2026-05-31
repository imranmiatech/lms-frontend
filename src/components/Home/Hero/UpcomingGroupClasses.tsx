import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import CourseCard from "@/pages/CoursesPage/CourseCard";
import EnrollModal from "@/pages/CoursesPage/EnrollModal";
import { Course } from "@/pages/CoursesPage/types";

const INITIAL_COURSES: Course[] = [
  {
    id: "1",
    title: "Web Development Bootcamp",
    category: "Programming",
    instructor: "David Chen",
    rating: 4.9,
    enrolled: 12,
    capacity: 15,
    starts: "May 20, 2026",
    startDate: "2026-05-20",
    duration: "6 weeks",
    durationWeeks: 6,
    price: 108,
  },
  {
    id: "2",
    title: "AI Development",
    category: "Programming",
    instructor: "David Chen",
    rating: 4.9,
    enrolled: 4,
    capacity: 15,
    starts: "May 31, 2026",
    startDate: "2026-05-31",
    duration: "3 weeks",
    durationWeeks: 3,
    price: 69,
  },
  {
    id: "3",
    title: "Complex Math",
    category: "Mathematics",
    instructor: "John David",
    rating: 5,
    enrolled: 8,
    capacity: 15,
    starts: "May 24, 2026",
    startDate: "2026-05-24",
    duration: "8 weeks",
    durationWeeks: 8,
    price: 206,
  },
];

export default function UpcomingGroupClasses() {
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [selectedCourseId, setSelectedCourseId] = useState<string>("1");
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>([]);
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [successNotification, setSuccessNotification] = useState<string | null>(null);

  const handleTriggerEnrollAction = (course: Course) => {
    if (enrolledCourseIds.includes(course.id)) return;
    setActiveCourse(course);
  };

  const handleConfirmEnrollment = (courseId: string) => {
    setEnrolledCourseIds((prev) => (prev.includes(courseId) ? prev : [...prev, courseId]));
    setCourses((prev) =>
      prev.map((course) =>
        course.id === courseId
          ? { ...course, enrolled: Math.min(course.enrolled + 1, course.capacity) }
          : course
      )
    );

    const enrolledCourse = courses.find((course) => course.id === courseId);
    setSelectedCourseId(courseId);
    setSuccessNotification(
      `Successfully enrolled in ${enrolledCourse?.title ?? "the class"}!`
    );
    setTimeout(() => setSuccessNotification(null), 5000);
    setActiveCourse(null);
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
      className="mx-auto px-3 md:px-10 xl:px-0 py-20 bg-[#E8EFE7] w-full "
    >
      <AnimatePresence>
        {successNotification && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            className="marker-class w-full max-w-[1200px] fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-[#133c35] text-white px-6 py-4 rounded-2xl shadow-xl border border-emerald-800"
          >
            <span className="bg-emerald-500 rounded-full p-1.5">
              <Check size={14} strokeWidth={3} />
            </span>
            <div className="text-sm font-semibold">{successNotification}</div>
            <button
              onClick={() => setSuccessNotification(null)}
              className="text-emerald-200 hover:text-white transition-colors"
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

      <motion.div
        variants={cardsContainerVariants}
        className=" w-full max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
      >
        {courses.map((course) => (
          <motion.div key={course.id} variants={cardItemVariants} whileHover={{ y: -2 }}>
            <CourseCard
              course={course}
              isActive={selectedCourseId === course.id}
              isEnrolled={enrolledCourseIds.includes(course.id)}
              onSelect={() => setSelectedCourseId(course.id)}
              onEnroll={() => handleTriggerEnrollAction(course)}
            />
          </motion.div>
        ))}
      </motion.div>

      <EnrollModal
        course={activeCourse}
        onClose={() => setActiveCourse(null)}
        onConfirm={(courseId) => handleConfirmEnrollment(courseId)}
      />
    </motion.section>
  );
}
