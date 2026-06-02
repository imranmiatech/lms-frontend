import { useNavigate } from "react-router-dom";
import { Calendar, Clock, Users, MoreHorizontal } from "lucide-react";

export interface Course {
  id: number;
  title: string;
  enrolled: number;
  total: number;
  nextClass: string;
  price: number;
  completion: number;
  status: "Active" | "Completed";
  image: string;
  description: string;
  totalEarning: number;
  nextLesson: string;
}

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const navigate = useNavigate();
  const isCompleted = course.status === "Completed";

  const handleManageCourse = () => {
    navigate(`/teacher/group-classes/${course.id}`, {
      state: { course },
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col">
      {/* Course Image */}
      <div className="relative">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-[180px] object-cover"
        />
        <div className="absolute top-3 left-3">
          <span
            className={`flex items-center gap-1.5 text-[12px] font-medium px-3 py-1 rounded-full bg-white/90 ${
              isCompleted ? "text-gray-600" : "text-gray-700"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isCompleted ? "bg-gray-400" : "bg-[#F97316]"
              }`}
            />
            {course.status}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="text-[16px] font-semibold text-gray-900">
          {course.title}
        </h3>

        {/* Completion Bar */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[12px] text-gray-500">Course Completion</span>
            {isCompleted ? (
              <span className="text-[12px] font-semibold text-[#1A3C34]">
                Completed
              </span>
            ) : (
              <span className="text-[12px] font-semibold text-gray-700">
                {course.completion}%
              </span>
            )}
          </div>
          <div className="h-1.5 rounded-full bg-gray-200">
            <div
              className={`h-1.5 rounded-full ${
                isCompleted ? "bg-[#1A3C34]" : "bg-[#F97316]"
              }`}
              style={{ width: `${course.completion}%` }}
            />
          </div>
        </div>

        {/* Meta Info */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[13px]">
            <span className="flex items-center gap-2 text-gray-500">
              <Calendar size={13} /> Next class
            </span>
            <span className="font-medium text-gray-800">
              {course.nextClass}
            </span>
          </div>
          <div className="flex items-center justify-between text-[13px]">
            <span className="flex items-center gap-2 text-gray-500">
              <Clock size={13} /> Price
            </span>
            <span className="font-medium text-gray-800">${course.price}</span>
          </div>
          <div className="flex items-center justify-between text-[13px]">
            <span className="flex items-center gap-2 text-gray-500">
              <Users size={13} /> Enrolled
            </span>
            <span className="font-medium text-gray-800">
              {course.enrolled}/{course.total} students
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 mt-1">
          <button
            onClick={handleManageCourse}
            className="flex-1 cursor-pointer bg-[#1A3C34] text-white py-2.5 rounded-xl text-[14px] font-semibold hover:bg-[#14302a] transition-colors"
          >
            Manage Course
          </button>
          <button className="border border-gray-200 rounded-xl p-2.5 hover:bg-gray-50 transition-colors">
            <MoreHorizontal size={18} className="text-gray-500" />
          </button>
        </div>
      </div>
    </div>
  );
}
