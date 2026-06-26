import { useState, useEffect } from "react";
import { CheckCircle, ArrowRight, Home, Pause, Play, CreditCard, LayoutDashboard } from "lucide-react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useGetMyProfileQuery } from "@/redux/features/auth/authApi";

const PaymentCourseSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const sessionId = searchParams.get("session_id");

  const { data: userProfile } = useGetMyProfileQuery();
  const userRole = userProfile?.user?.role; // "TUTOR", "STUDENT", or "ADMIN"
  const fullName = userProfile?.user?.fullName;

  // Set up role-based redirect target
  const dashboardPath = userRole === "TUTOR" ? "/teacher/dashboard" : "/student/dashboard";
  const historyPath = userRole === "TUTOR" ? "/teacher/earning" : "/student/payments";

  const [countdown, setCountdown] = useState(8);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    if (countdown <= 0) {
      navigate(dashboardPath);
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, isPaused, navigate, dashboardPath]);

  // Container motion variants
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.15,
      },
    },
  } as any;

  // Item motion variants
  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  } as any;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50/60 via-white to-emerald-50/60 flex items-center justify-center px-4 py-16">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-2xl"
      >
        <div className="bg-white rounded-3xl shadow-2xl border border-green-100 p-8 md:p-12 text-center relative overflow-hidden">
          {/* Top Decorative bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500" />

          {/* Success Icon */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center mb-6"
          >
            <div className="bg-green-50 p-5 rounded-full ring-8 ring-green-50/50">
              <CheckCircle className="w-16 h-16 text-green-600 animate-pulse" />
            </div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight"
          >
            Payment Successful!
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-gray-650 max-w-lg mx-auto mb-8 font-medium leading-relaxed"
          >
            {fullName ? `Thank you for your purchase, ${fullName}!` : "Thank you for your purchase!"} Your payment has been processed successfully and your learning journey is ready to begin.
          </motion.p>

          {/* Countdown Redirect Alert */}
          <motion.div
            variants={itemVariants}
            className="bg-emerald-50/75 border border-emerald-100 rounded-2xl p-4 mb-8 flex items-center justify-between gap-4 max-w-md mx-auto"
          >
            <div className="flex items-center gap-3 text-left">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white text-sm font-bold">
                {countdown}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-emerald-950">
                  Auto-redirecting
                </span>
                <span className="text-xs text-emerald-800">
                  Going to your dashboard shortly
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsPaused((prev) => !prev)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-emerald-200 text-xs font-bold text-emerald-800 hover:bg-emerald-50 transition cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play size={12} className="fill-emerald-800" /> Resume
                </>
              ) : (
                <>
                  <Pause size={12} className="fill-emerald-800" /> Pause
                </>
              )}
            </button>
          </motion.div>

          {/* Session Info */}
          {sessionId && (
            <motion.div
              variants={itemVariants}
              className="bg-gray-50 border border-gray-150 rounded-2xl p-4 mb-8 max-w-lg mx-auto"
            >
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                Transaction Session ID
              </p>
              <p className="font-mono text-xs md:text-sm break-all text-gray-700 font-medium">
                {sessionId}
              </p>
            </motion.div>
          )}

          {/* Status Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-left"
          >
            <div className="bg-green-50/50 border border-green-100 rounded-2xl p-4 transition-all hover:shadow-md">
              <h3 className="font-bold text-green-800 text-sm mb-0.5">Payment</h3>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</p>
              <p className="text-sm font-bold text-green-700 mt-2">Completed</p>
            </div>

            <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-4 transition-all hover:shadow-md">
              <h3 className="font-bold text-blue-800 text-sm mb-0.5">Enrollment</h3>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Access</p>
              <p className="text-sm font-bold text-blue-700 mt-2">Confirmed</p>
            </div>

            <div className="bg-purple-50/50 border border-purple-100 rounded-2xl p-4 transition-all hover:shadow-md">
              <h3 className="font-bold text-purple-800 text-sm mb-0.5">Schedule</h3>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Timing</p>
              <p className="text-sm font-bold text-purple-700 mt-2">Instant Setup</p>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center"
          >
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 px-6 py-3.5 rounded-xl font-semibold transition"
            >
              <Home size={18} />
              Back Home
            </Link>

            <Link
              to={historyPath}
              className="inline-flex items-center justify-center gap-2 bg-gray-55 hover:bg-gray-100 border border-gray-200 text-gray-700 px-6 py-3.5 rounded-xl font-semibold transition"
            >
              <CreditCard size={18} />
              Billing Details
            </Link>

            <Link
              to={dashboardPath}
              className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3.5 rounded-xl font-semibold transition shadow-lg shadow-green-600/10"
            >
              <LayoutDashboard size={18} />
              Go to Dashboard
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.p
          variants={itemVariants}
          className="text-center text-sm text-gray-500 mt-6"
        >
          A confirmation email has been sent to your registered email address.
        </motion.p>
      </motion.div>
    </div>
  );
};

export default PaymentCourseSuccess;