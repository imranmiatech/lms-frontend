import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import PrivateLessonsTable from "../../components/TeacherDashboard/privateLesson/PrivateLessonsTable";

export default function PrivateLessonsPage() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 bg-[#F5F9FA] min-h-screen">
      <main>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 md:mb-8 gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-[28px] font-medium text-gray-900 leading-tight">
              Private Lessons
            </h1>
            <p className="text-[12px] sm:text-[13px] md:text-[14px] text-gray-500 mt-1">
              Manage all your 1-on-1 sessions
            </p>
          </div>
          <button
            onClick={() =>
              navigate("/teacher/create-course/basic-info?from=private-lessons")
            }
            className="flex items-center cursor-pointer justify-center gap-1.5 sm:gap-2 bg-[#1A3C34] hover:bg-[#14302a] text-white text-[11px] sm:text-[13px] md:text-[14px] font-semibold px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3.5 rounded-xl transition-all w-fit self-start md:self-auto active:scale-95 shadow-sm"
          >
            Create Course
            <Plus size={14} className="sm:w-4 md:w-[18px]" strokeWidth={2.5} />
          </button>
        </div>

        <PrivateLessonsTable />
      </main>
    </div>
  );
}
