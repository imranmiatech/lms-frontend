// components/StudentDetailDrawer.tsx

import {
  X,
  Mail,
  BookOpen,
  CheckCircle2,
  Calendar,
  MessageSquare,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { StudentListItem } from "../../../redux/features/TeacherDashApi/Students/studentTypes";

interface StudentDetailDrawerProps {
  student: StudentListItem | null;
  onClose: () => void;
  onChat: (studentId: string) => void;
  isCreatingChat: boolean;
}

const BADGE_STYLE: Record<string, { bg: string; dot: string; text: string }> = {
  group: { bg: "bg-blue-50", dot: "bg-blue-500", text: "text-blue-600" },
  private: {
    bg: "bg-orange-50",
    dot: "bg-orange-400",
    text: "text-orange-500",
  },
};

function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function StudentDetailDrawer({
  student,
  onClose,
  onChat,
  isCreatingChat,
}: StudentDetailDrawerProps) {
  return (
    <AnimatePresence>
      {student && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 h-full w-full max-w-[420px] z-[100] bg-white shadow-2xl flex flex-col overflow-hidden"
          >
            {/* ── Top accent bar ── */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#0E3128] via-[#1a5c4a] to-orange-400" />

            {/* ── Header ── */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <span className="text-[13px] font-semibold text-gray-500 tracking-wide uppercase">
                Student Profile
              </span>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* ── Scrollable body ── */}
            <div className="flex-1 overflow-y-auto">
              {/* Avatar + name block */}
              <div className="flex flex-col items-center pt-8 pb-6 px-6 border-b border-gray-100">
                <div className="relative mb-4">
                  {student.studentImage ? (
                    <img
                      src={student.studentImage}
                      alt={student.studentName}
                      className="w-20 h-20 rounded-full object-cover ring-4 ring-white shadow-lg"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-[#0E3128] flex items-center justify-center ring-4 ring-white shadow-lg">
                      <span className="text-2xl font-bold text-white">
                        {getInitials(student.studentName)}
                      </span>
                    </div>
                  )}
                  {/* Online indicator placeholder */}
                  <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-white" />
                </div>

                <h2 className="text-[20px] font-bold text-gray-900 text-center leading-tight">
                  {student.studentName}
                </h2>
                <div className="flex items-center gap-1.5 mt-1.5 text-gray-500">
                  <Mail size={13} strokeWidth={2} />
                  <span className="text-[13px]">{student.studentEmail}</span>
                </div>
              </div>

              {/* ── Stats row ── */}
              <div className="grid grid-cols-3 divide-x divide-gray-100 border-b border-gray-100">
                {[
                  {
                    icon: <BookOpen size={16} className="text-[#0E3128]" />,
                    value: student.courses,
                    label: "Courses",
                  },
                  {
                    icon: (
                      <CheckCircle2 size={16} className="text-emerald-500" />
                    ),
                    value: student.lessonCompleted,
                    label: "Lessons done",
                  },
                  {
                    icon: <Calendar size={16} className="text-orange-400" />,
                    value: formatDate(student.joined).split(",")[0], // "June 14"
                    label: "Joined",
                  },
                ].map(({ icon, value, label }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-1.5 py-5 px-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center">
                      {icon}
                    </div>
                    <span className="text-[15px] font-bold text-gray-900 leading-none">
                      {value}
                    </span>
                    <span className="text-[11px] text-gray-400 font-medium text-center">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* ── Active courses ── */}
              <div className="px-6 py-5 border-b border-gray-100">
                <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  Active Courses
                </p>
                {student.activeCourses.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {student.activeCourses.map((type) => {
                      const style = BADGE_STYLE[type] ?? {
                        bg: "bg-gray-100",
                        dot: "bg-gray-400",
                        text: "text-gray-600",
                      };
                      return (
                        <span
                          key={type}
                          className={`inline-flex items-center gap-1.5 text-[12px] font-semibold px-3 py-1.5 rounded-full ${style.bg} ${style.text}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${style.dot}`}
                          />
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </span>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-[13px] text-gray-400">
                    No active courses.
                  </p>
                )}
              </div>

              {/* ── Member since ── */}
              <div className="px-6 py-5">
                <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  Member Since
                </p>
                <div className="flex items-center gap-3 bg-gray-50 rounded-2xl px-4 py-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center shrink-0 shadow-sm">
                    <Calendar size={16} className="text-[#0E3128]" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-gray-800">
                      {formatDate(student.joined)}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      Enrolled date
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Footer CTA ── */}
            <div className="px-6 py-5 border-t border-gray-100 bg-gray-50/60">
              <button
                onClick={() => onChat(student.studentId)}
                disabled={isCreatingChat}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#0E3128] text-white rounded-2xl font-bold text-[14px] hover:bg-[#14402f] active:scale-[0.98] transition-all shadow-lg shadow-[#0E3128]/20 disabled:opacity-60 cursor-pointer"
              >
                {isCreatingChat ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Opening chat…
                  </>
                ) : (
                  <>
                    <MessageSquare size={16} />
                    Message Student
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
