// src/pages/EnrollModal.tsx (Updated)

import React, { useState, useEffect } from "react";
import { UICourse } from "@/redux/features/home/course/courseTypes";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  Clock,
  Sparkles,
  Check,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  User,
  Mail,
  Globe,
} from "lucide-react";

// interface EnrollModalProps {
//   course: UICourse | null;
//   onClose: () => void;
//   onConfirm: (courseId: string, name: string, email: string) => void;
//   isEnrolling?: boolean;
// }
interface EnrollModalProps {
  course: UICourse | null;
  onClose: () => void;
  onConfirm: (courseId: string, name: string, email: string) => void;
  isEnrolling?: boolean;
}

export default function EnrollModal({
  course,
  onClose,
  onConfirm,
  isEnrolling = false,
}: EnrollModalProps) {
  const [step, setStep] = useState<"review" | "checkout">("review");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.2, ease: "easeOut" as const },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.16, ease: "easeIn" as const },
    },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.96, y: 24 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 24,
        stiffness: 300,
        mass: 0.9,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.98,
      y: 12,
      transition: { duration: 0.18, ease: "easeInOut" as const },
    },
  };

  useEffect(() => {
    if (course) {
      setStep("review");
      setError("");
      setName("");
      setEmail("");
    }
  }, [course]);

  if (!course) return null;

  const currentStudents = course.enrolled;
  const fillPercentage = (currentStudents / course.capacity) * 100;

  const featuresList =
    course.features && course.features.length > 0
      ? course.features
      : [
          "8 live sessions per week",
          "Certificate of completion",
          "Private Discord community",
          "Portfolio of 4 real projects",
          "Lifetime access to recordings",
          `1-on-1 office hours with ${course.instructor.split(" ")[0] || "Instructor"}`,
        ];

  const handleNextStep = () => {
    setStep("checkout");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    setError("");
    onConfirm(course.id, name, email);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 bg-neutral-900/50 backdrop-blur-xs"
        />

        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative bg-white w-full max-w-[500px] rounded-[24px] overflow-hidden shadow-2xl z-55 border border-neutral-100 flex flex-col my-8"
        >
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="absolute right-5 top-5 p-1.5 rounded-full hover:bg-neutral-150 text-neutral-400 hover:text-neutral-600 transition cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <AnimatePresence mode="wait">
            {step === "review" ? (
              <motion.div
                key="step-review"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="p-6 sm:p-7 space-y-6"
              >
                <div className="flex gap-4 items-start pr-8">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-neutral-100 border border-neutral-150 relative">
                    {course.imageUrl ? (
                      <img
                        src={course.imageUrl}
                        alt={course.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-tr from-indigo-50 to-pink-50 flex items-center justify-center">
                        <Sparkles className="w-8 h-8 text-neutral-400" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl sm:text-[22px] font-bold text-neutral-900 leading-snug tracking-tight">
                      {course.title}
                    </h3>
                    <p className="text-sm text-neutral-500 font-medium mt-1">
                      with{" "}
                      <span className="text-[#E06D1E] font-semibold">
                        {course.instructor}
                      </span>
                    </p>

                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-semibold text-neutral-400 mt-2.5">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                        {course.timeSlot || "Today, 3:00 pm"}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-neutral-400" />
                        {course.durationMin || "60 min"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-bold text-neutral-500">
                    <span className="flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4 text-neutral-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                        />
                      </svg>
                      Enrolled
                    </span>
                    <span>
                      {currentStudents}/{course.capacity} students
                    </span>
                  </div>
                  <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${fillPercentage}%` }}
                      className="bg-[#0f4d3a] h-full rounded-full transition-all duration-500"
                    />
                  </div>
                </div>

                <div className="space-y-3 border-t border-neutral-100/80 pt-4 pb-1">
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-neutral-500 flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-neutral-400 stroke-[1.8]" />
                      Starts
                    </span>
                    <span className="text-[#374151] font-semibold">
                      {course.starts}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-neutral-500 flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-neutral-400 stroke-[1.8]" />
                      Duration
                    </span>
                    <span className="text-[#374151] font-semibold">
                      {course.duration}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-neutral-500 flex items-center gap-2.5">
                      <Calendar className="w-4 h-4 text-neutral-400 stroke-[1.8]" />
                      Schedule
                    </span>
                    <span className="text-[#374151] font-semibold text-right max-w-[280px] truncate sm:overflow-visible sm:whitespace-normal">
                      {course.schedule || "Tue & Thu • 6:00 PM – 8:00 PM (EDT)"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-neutral-500 flex items-center gap-2.5">
                      <Globe className="w-4 h-4 text-neutral-400 stroke-[1.8]" />
                      Language
                    </span>
                    <span className="text-[#374151] font-semibold">
                      {course.language || "English"}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-b border-neutral-100/80 py-4">
                  <span className="text-xl font-bold text-neutral-900">
                    Total:
                  </span>
                  <div className="flex flex-col items-end">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#0f4d3a] leading-tight">
                      ${course.price}
                    </span>
                    <span className="text-[11px] text-neutral-400 font-semibold tracking-wide">
                      course fee
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {featuresList.slice(0, 4).map((perk, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-[18px] h-[18px] rounded-full border border-orange-500 flex items-center justify-center text-orange-500 bg-orange-50/50 flex-shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="text-sm font-semibold text-neutral-700">
                        {perk}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <button
                    id="cancel-modal-btn"
                    onClick={onClose}
                    className="flex-1 max-h-12 py-3 rounded-xl border border-neutral-350 text-neutral-800 font-bold text-[15px] hover:bg-neutral-50 transition cursor-pointer text-center"
                  >
                    Cancel
                  </button>
                  <button
                    id="next-step-btn"
                    onClick={handleNextStep}
                    className="flex-1 max-h-12 py-3 rounded-xl bg-[#0f4d3a] hover:bg-[#0a3c2e] text-white font-bold text-[15px] transition shadow-md shadow-[#0f4d3a]/10 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Continue payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="step-checkout"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="p-6 sm:p-7"
              >
                <button
                  id="back-to-review-btn"
                  onClick={() => setStep("review")}
                  className="inline-flex items-center gap-1 text-xs font-bold text-neutral-400 hover:text-neutral-700 transition uppercase tracking-wide mb-6 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Back to details
                </button>

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-neutral-900 tracking-tight">
                    Complete Registration
                  </h3>
                  <p className="text-xs text-neutral-400 mt-0.5 font-medium">
                    You are registering for{" "}
                    <strong className="text-neutral-700 font-semibold">
                      {course.title}
                    </strong>{" "}
                    of ${course.price} tuition fee.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                      Full name
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400">
                        <User className="w-4 h-4" />
                      </span>
                      <input
                        id="enroll-name-input"
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setError("");
                        }}
                        className="w-full text-sm font-medium pl-10 pr-4 py-3 bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
                      Email address
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400">
                        <Mail className="w-4 h-4" />
                      </span>
                      <input
                        id="enroll-email-input"
                        type="email"
                        required
                        placeholder="e.g. john@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setError("");
                        }}
                        className="w-full text-sm font-medium pl-10 pr-4 py-3 bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/20"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="text-xs font-semibold text-red-500 bg-red-50 p-3 rounded-xl border border-red-100">
                      {error}
                    </div>
                  )}

                  <div className="pt-4 flex items-center gap-3">
                    <button
                      type="button"
                      id="cancel-checkout-btn"
                      onClick={() => setStep("review")}
                      className="flex-1 max-h-12 py-3 rounded-xl border border-neutral-300 text-neutral-800 font-bold text-[15px] hover:bg-neutral-50 transition cursor-pointer text-center"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      id="submit-enroll-btn"
                      disabled={isEnrolling}
                      className="flex-1 max-h-12 py-3 rounded-xl bg-[#0f4d3a] hover:bg-[#0a3c2e] text-white font-bold text-[15px] transition shadow-md shadow-[#0f4d3a]/10 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isEnrolling ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <span>Complete payment</span>
                          <ChevronRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

//     import React, { useState, useEffect } from "react";
// import { Course } from "./types";
// import { motion, AnimatePresence } from "framer-motion";
// import { X, Calendar, Clock, Sparkles, Check, ChevronRight, ArrowLeft, ArrowRight, User, Mail, Globe } from "lucide-react";

// interface EnrollModalProps {
//   course: Course | null;
//   onClose: () => void;
//   onConfirm: (courseId: string, name: string, email: string) => void;
// }

// export default function EnrollModal({
//   course,
//   onClose,
//   onConfirm,
// }: EnrollModalProps) {
//   const [step, setStep] = useState<"review" | "checkout">("review");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [error, setError] = useState("");

//   const backdropVariants = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { duration: 0.2, ease: "easeOut" as const } },
//     exit: { opacity: 0, transition: { duration: 0.16, ease: "easeIn" as const } },
//   };

//   const modalVariants = {
//     hidden: { opacity: 0, scale: 0.96, y: 24 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       y: 0,
//       transition: { type: "spring" as const, damping: 24, stiffness: 300, mass: 0.9 },
//     },
//     exit: {
//       opacity: 0,
//       scale: 0.98,
//       y: 12,
//       transition: { duration: 0.18, ease: "easeInOut" as const },
//     },
//   };

//   const contentVariants = {
//     hidden: { opacity: 0, y: 12 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.24, ease: "easeOut" as const, staggerChildren: 0.04 },
//     },
//     exit: { opacity: 0, y: -8, transition: { duration: 0.16, ease: "easeIn" as const } },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 10 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.22, ease: "easeOut" as const } },
//   };

//   // Whenever course changes, reset step to review and clear errors
//   useEffect(() => {
//     if (course) {
//       setStep("review");
//       setError("");
//     }
//   }, [course]);

//   if (!course) return null;

//   const currentStudents = course.enrolled;
//   const fillPercentage = (currentStudents / course.capacity) * 100;

//   // Features list falling back to a clean list matching the image
//   const featuresList = course.features && course.features.length > 0
//     ? course.features
//     : [
//         "8 live sessions per week",
//         "Certificate of completion",
//         "Private Discord community",
//         "Portfolio of 4 real projects",
//         "Lifetime access to recordings",
//         `1-on-1 office hours with ${course.instructor.split(" ")[0] || 'David'}`
//       ];

//   const handleNextStep = () => {
//     setStep("checkout");
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!name.trim()) {
//       setError("Please enter your name");
//       return;
//     }
//     if (!email.trim() || !email.includes("@")) {
//       setError("Please enter a valid email address");
//       return;
//     }
//     setError("");
//     onConfirm(course.id, name, email);
//     // Reset form
//     setName("");
//     setEmail("");
//     setStep("review");
//   };

//   return (
//     <AnimatePresence>
//       <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
//         {/* Backdrop overlay */}
//         <motion.div
//           variants={backdropVariants}
//           initial="hidden"
//           animate="visible"
//           exit="exit"
//           onClick={onClose}
//           className="fixed inset-0 bg-neutral-900/50 backdrop-blur-xs"
//         />

//         {/* Modal Main container */}
//         <motion.div
//           variants={modalVariants}
//           initial="hidden"
//           animate="visible"
//           exit="exit"
//           className="relative bg-white w-full max-w-[500px] rounded-[24px] overflow-hidden shadow-2xl z-55 border border-neutral-100 flex flex-col my-8"
//         >
//           {/* Header row with absolute close button */}
//           <button
//             id="close-modal-btn"
//             onClick={onClose}
//             className="absolute right-5 top-5 p-1.5 rounded-full hover:bg-neutral-150 text-neutral-400 hover:text-neutral-600 transition cursor-pointer z-10"
//           >
//             <X className="w-5 h-5" />
//           </button>

//           {/* Animate Step Transitions */}
//           <AnimatePresence mode="wait">
//             {step === "review" ? (
//               <motion.div
//                 key="step-review"
//                 variants={contentVariants}
//                 initial="hidden"
//                 animate="visible"
//                 exit="exit"
//                 className="p-6 sm:p-7 space-y-6"
//               >
//                 {/* Course core layout with thumbnail on left */}
//                 <motion.div variants={itemVariants} className="flex gap-4 items-start pr-8">
//                   <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-neutral-100 border border-neutral-150 relative">
//                     {course.imageUrl ? (
//                       <img
//                         src={course.imageUrl}
//                         alt={course.title}
//                         className="w-full h-full object-cover"
//                         referrerPolicy="no-referrer"
//                       />
//                     ) : (
//                       <div className="w-full h-full bg-gradient-to-tr from-indigo-50 to-pink-50 flex items-center justify-center">
//                         <Sparkles className="w-8 h-8 text-neutral-400" />
//                       </div>
//                     )}
//                   </div>

//                   <div className="flex-1 min-w-0">
//                     <h3 className="text-xl sm:text-[22px] font-bold text-neutral-900 leading-snug tracking-tight">
//                       {course.title}
//                     </h3>
//                     <p className="text-sm text-neutral-500 font-medium mt-1">
//                       with <span className="text-[#E06D1E] font-semibold">{course.instructor}</span>
//                     </p>

//                     {/* Metadata pill badges */}
//                     <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-semibold text-neutral-400 mt-2.5">
//                       <span className="flex items-center gap-1.5">
//                         <Calendar className="w-3.5 h-3.5 text-neutral-400" />
//                         {course.timeSlot || "Today, 3:00 pm"}
//                       </span>
//                       <span className="flex items-center gap-1.5">
//                         <Clock className="w-3.5 h-3.5 text-neutral-400" />
//                         {course.durationMin || "60 min"}
//                       </span>
//                     </div>
//                   </div>
//                 </motion.div>

//                 {/* Enrolled meter matching the requested design */}
//                 <motion.div variants={itemVariants} className="space-y-1.5">
//                   <div className="flex justify-between items-center text-xs font-bold text-neutral-500">
//                     <span className="flex items-center gap-1.5">
//                       <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
//                       </svg>
//                       Enrolled
//                     </span>
//                     <span>{currentStudents}/{course.capacity} students</span>
//                   </div>
//                   {/* Progress track */}
//                   <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden">
//                     <div
//                       style={{ width: `${fillPercentage}%` }}
//                       className="bg-[#0f4d3a] h-full rounded-full transition-all duration-500"
//                     />
//                   </div>
//                 </motion.div>

//                 {/* Specification parameters */}
//                 <motion.div variants={itemVariants} className="space-y-3 border-t border-neutral-100/80 pt-4 pb-1">
//                   <div className="flex justify-between items-center text-sm font-medium">
//                     <span className="text-neutral-500 flex items-center gap-2.5">
//                       <Calendar className="w-4 h-4 text-neutral-400 stroke-[1.8]" />
//                       Starts
//                     </span>
//                     <span className="text-[#374151] font-semibold">{course.starts}</span>
//                   </div>
//                   <div className="flex justify-between items-center text-sm font-medium">
//                     <span className="text-neutral-500 flex items-center gap-2.5">
//                       <Clock className="w-4 h-4 text-neutral-400 stroke-[1.8]" />
//                       Duration
//                     </span>
//                     <span className="text-[#374151] font-semibold">{course.duration}</span>
//                   </div>
//                   <div className="flex justify-between items-center text-sm font-medium">
//                     <span className="text-neutral-500 flex items-center gap-2.5">
//                       <Calendar className="w-4 h-4 text-neutral-400 stroke-[1.8]" />
//                       Schedule
//                     </span>
//                     <span className="text-[#374151] font-semibold text-right max-w-[280px] truncate sm:overflow-visible sm:whitespace-normal">
//                       {course.schedule || "Tue & Thu • 6:00 PM – 8:00 PM (EDT)"}
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center text-sm font-medium">
//                     <span className="text-neutral-500 flex items-center gap-2.5">
//                       <Globe className="w-4 h-4 text-neutral-400 stroke-[1.8]" />
//                       Language
//                     </span>
//                     <span className="text-[#374151] font-semibold">{course.language || "English"}</span>
//                   </div>
//                 </motion.div>

//                 {/* Total pricing container */}
//                 <motion.div variants={itemVariants} className="flex justify-between items-center border-t border-b border-neutral-100/80 py-4">
//                   <span className="text-xl font-bold text-neutral-900">Total:</span>
//                   <div className="flex flex-col items-end">
//                     <span className="text-2xl sm:text-3xl font-extrabold text-[#0f4d3a] leading-tight">
//                       ${course.price}
//                     </span>
//                     <span className="text-[11px] text-neutral-400 font-semibold tracking-wide">
//                       course fee
//                     </span>
//                   </div>
//                 </motion.div>

//                 {/* Perks list */}
//                 <motion.div variants={itemVariants} className="space-y-3">
//                   {featuresList.map((perk, idx) => (
//                     <div key={idx} className="flex items-center gap-3">
//                       <div className="w-[18px] h-[18px] rounded-full border border-orange-500 flex items-center justify-center text-orange-500 bg-orange-50/50 flex-shrink-0">
//                         <Check className="w-3 h-3 stroke-[3]" />
//                       </div>
//                       <span className="text-sm font-semibold text-neutral-700">{perk}</span>
//                     </div>
//                   ))}
//                 </motion.div>

//                 {/* Modal footer view */}
//                 <motion.div variants={itemVariants} className="flex items-center gap-3 pt-4">
//                   <button
//                     id="cancel-modal-btn"
//                     onClick={onClose}
//                     className="flex-1 max-h-12 py-3 rounded-xl border border-neutral-350 text-neutral-800 font-bold text-[15px] hover:bg-neutral-50 transition cursor-pointer text-center"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     id="next-step-btn"
//                     onClick={handleNextStep}
//                     className="flex-1 max-h-12 py-3 rounded-xl bg-[#0f4d3a] hover:bg-[#0a3c2e] text-white font-bold text-[15px] transition shadow-md shadow-[#0f4d3a]/10 flex items-center justify-center gap-1.5 cursor-pointer"
//                   >
//                     <span>Continue payment</span>
//                     <ArrowRight className="w-4 h-4" />
//                   </button>
//                 </motion.div>
//               </motion.div>
//             ) : (
//               <motion.div
//                 key="step-checkout"
//                 variants={contentVariants}
//                 initial="hidden"
//                 animate="visible"
//                 exit="exit"
//                 className="p-6 sm:p-7"
//               >
//                 {/* Back Link */}
//                 <motion.button
//                   variants={itemVariants}
//                   id="back-to-review-btn"
//                   onClick={() => setStep("review")}
//                   className="inline-flex items-center gap-1 text-xs font-bold text-neutral-400 hover:text-neutral-700 transition uppercase tracking-wide mb-6 cursor-pointer"
//                 >
//                   <ArrowLeft className="w-4 h-4" /> Back to details
//                 </motion.button>

//                 <motion.div variants={itemVariants} className="mb-6">
//                   <h3 className="text-xl font-bold text-neutral-900 tracking-tight">Complete Registration</h3>
//                   <p className="text-xs text-neutral-400 mt-0.5 font-medium">
//                     You are registering for <strong className="text-neutral-700 font-semibold">{course.title}</strong> of ${course.price} tuitionfee.
//                   </p>
//                 </motion.div>

//                 <motion.form variants={itemVariants} onSubmit={handleSubmit} className="space-y-4">
//                   {/* Name Input */}
//                   <div className="space-y-1.5">
//                     <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
//                       Full name
//                     </label>
//                     <div className="relative">
//                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400">
//                         <User className="w-4 h-4" />
//                       </span>
//                       <input
//                         id="enroll-name-input"
//                         type="text"
//                         required
//                         placeholder="e.g. John Doe"
//                         value={name}
//                         onChange={(e) => {
//                           setName(e.target.value);
//                           setError("");
//                         }}
//                         className="w-full text-sm font-medium pl-10 pr-4 py-3 bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/20"
//                       />
//                     </div>
//                   </div>

//                   {/* Email Input */}
//                   <div className="space-y-1.5">
//                     <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
//                       Email address
//                     </label>
//                     <div className="relative">
//                       <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400">
//                         <Mail className="w-4 h-4" />
//                       </span>
//                       <input
//                         id="enroll-email-input"
//                         type="email"
//                         required
//                         placeholder="e.g. john@example.com"
//                         value={email}
//                         onChange={(e) => {
//                           setEmail(e.target.value);
//                           setError("");
//                         }}
//                         className="w-full text-sm font-medium pl-10 pr-4 py-3 bg-white border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900/20"
//                       />
//                     </div>
//                   </div>

//                   {error && (
//                     <div className="text-xs font-semibold text-red-500 bg-red-50 p-3 rounded-xl border border-red-100">
//                       {error}
//                     </div>
//                   )}

//                   <div className="pt-4 flex items-center gap-3">
//                     <button
//                       type="button"
//                       id="cancel-checkout-btn"
//                       onClick={() => setStep("review")}
//                       className="flex-1 max-h-12 py-3 rounded-xl border border-neutral-300 text-neutral-800 font-bold text-[15px] hover:bg-neutral-50 transition cursor-pointer text-center"
//                     >
//                       Back
//                     </button>
//                     <button
//                       type="submit"
//                       id="submit-enroll-btn"
//                       className="flex-1 max-h-12 py-3 rounded-xl bg-[#0f4d3a] hover:bg-[#0a3c2e] text-white font-bold text-[15px] transition shadow-md shadow-[#0f4d3a]/10 flex items-center justify-center gap-1.5 cursor-pointer"
//                     >
//                       <span>Complete payment</span>
//                       <ChevronRight className="w-4 h-4" />
//                     </button>
//                   </div>
//                 </motion.form>
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </motion.div>
//       </div>
//     </AnimatePresence>
//   );
// }
