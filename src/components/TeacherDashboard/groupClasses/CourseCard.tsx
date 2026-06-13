import { useNavigate } from "react-router-dom";
import { Calendar, Clock, Users, MoreHorizontal } from "lucide-react";
import type { Course } from "@/redux/features/TeacherDashApi/Createcourse/courseTypes";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const navigate = useNavigate();

  const enrolledCount = course.enrolledStudentCount ?? 0;
  const maxStudents = course.maxStudent ?? 1;
  const pct = Math.min(Math.round((enrolledCount / maxStudents) * 100), 100);

  const isCompleted = pct >= 100;

  const startDateFormatted = course.startDate
    ? new Date(course.startDate).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—";

  const handleManageCourse = () => {
    navigate(`/teacher/group-classes/${course.id}`, {
      state: { course },
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col">
      {/* Image */}
      {course.image ? (
        <div className="relative">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-[180px] object-cover"
          />
          <div className="absolute top-3 left-3">
            <span className="flex items-center gap-1.5 text-[12px] font-medium px-3 py-1 rounded-full bg-white/90 text-gray-700">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isCompleted ? "bg-gray-400" : "bg-[#F97316]"
                }`}
              />
              {isCompleted ? "Completed" : "Active"}
            </span>
          </div>
        </div>
      ) : (
        <div className="w-full h-[180px] bg-gray-100 flex items-center justify-center">
          <span className="text-gray-400 text-sm">No image</span>
        </div>
      )}

      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="text-[16px] font-semibold text-gray-900">
          {course.title}
        </h3>

        {/* Progress */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[12px] text-gray-500">Enrollment</span>
            {isCompleted ? (
              <span className="text-[12px] font-semibold text-[#1A3C34]">
                Full
              </span>
            ) : (
              <span className="text-[12px] font-semibold text-gray-700">
                {pct}%
              </span>
            )}
          </div>
          <div className="h-1.5 rounded-full bg-gray-200">
            <div
              className={`h-1.5 rounded-full ${
                isCompleted ? "bg-[#1A3C34]" : "bg-[#F97316]"
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Info rows */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[13px]">
            <span className="flex items-center gap-2 text-gray-500">
              <Calendar size={13} /> Start Date
            </span>
            <span className="font-medium text-gray-800">
              {startDateFormatted}
            </span>
          </div>
          <div className="flex items-center justify-between text-[13px]">
            <span className="flex items-center gap-2 text-gray-500">
              <Clock size={13} /> Duration
            </span>
            <span className="font-medium text-gray-800">
              {course.courseDuration} weeks
            </span>
          </div>
          <div className="flex items-center justify-between text-[13px]">
            <span className="flex items-center gap-2 text-gray-500">
              <Users size={13} /> Enrolled
            </span>
            <span className="font-medium text-gray-800">
              {enrolledCount}/{maxStudents} students
            </span>
          </div>
        </div>

        {/* Price + Actions */}
        <div className="flex items-center justify-between mt-1">
          <div>
            <div className="text-[18px] sm:text-[20px] md:text-[22px] font-bold text-gray-900">
              ${course.pricePerStudent}
            </div>
            <div className="text-[10px] sm:text-[11px] text-gray-500">
              Per student fee
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleManageCourse}
              className="bg-[#1A3C34] text-white px-4 sm:px-5 py-1.5 sm:py-2 rounded-xl text-[12px] sm:text-[13px] md:text-[14px] font-semibold hover:bg-[#14302a] transition-colors cursor-pointer"
            >
              Manage Course
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors cursor-pointer">
              <MoreHorizontal size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
