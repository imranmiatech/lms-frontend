import { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import CourseHeader from "../../components/TeacherDashboard/groupClasses/CourseHeader";
import CourseStatsCards from "../../components/TeacherDashboard/groupClasses/CourseStatsCards";
import CourseTabs, {
  type TabType,
} from "../../components/TeacherDashboard/groupClasses/CourseTabs";
import StudentsTab from "../../components/TeacherDashboard/groupClasses/tabs/StudentsTab";
import LessonsTab from "../../components/TeacherDashboard/groupClasses/tabs/LessonsTab";
import ResourcesTab from "../../components/TeacherDashboard/groupClasses/tabs/ResourcesTab";

export default function ManageCoursePage() {
  const navigate = useNavigate();
  const { courseId } = useParams<{ courseId: string }>();
  const [searchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState<TabType>(
    (searchParams.get("tab") as TabType) ?? "Students",
  );

  return (
    <div className="bg-[#F9FAFB] min-h-full">
      <button
        onClick={() => navigate(-1)}
        className="flex cursor-pointer items-center gap-1.5 text-[14px] text-blue-400 hover:text-blue-600 mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to the course
      </button>

      <div className="mb-6">
        <CourseHeader courseId={courseId || ""} />
      </div>

      <div className="mb-6">
        <CourseStatsCards courseId={courseId || ""} />
      </div>

      <div className="mb-6">
        <CourseTabs activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {activeTab === "Students" && <StudentsTab courseId={courseId || ""} />}
      {activeTab === "Lessons" && <LessonsTab courseId={courseId || ""} />}
      {activeTab === "Resources" && <ResourcesTab courseId={courseId || ""} />}
    </div>
  );
}
