import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import CourseHeader from "../../components/TeacherDashboard/groupClasses/CourseHeader";
import CourseStatsCards from "../../components/TeacherDashboard/groupClasses/CourseStatsCards";
import CourseTabs, {
  type TabType,
} from "../../components/TeacherDashboard/groupClasses/CourseTabs";
import StudentsTab from "../../components/TeacherDashboard/groupClasses/tabs/StudentsTab";
import LessonsTab from "../../components/TeacherDashboard/groupClasses/tabs/LessonsTab";
import ResourcesTab from "../../components/TeacherDashboard/groupClasses/tabs/ResourcesTab";

const DEFAULT_COURSE = {
  title: "Web Development Bootcamp",
  description:
    "A comprehensive, project-driven bootcamp covering the full web development stack. You'll build real-world applications from scratch — from HTML/CSS foundations to React and Node.js backends.",
  image:
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=120&h=80&fit=crop",
  enrolled: 12,
  totalEarning: 2630,
  nextLesson: "3 pm",
};

export default function ManageCoursePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<TabType>("Students");

  const course = location.state?.course
    ? { ...DEFAULT_COURSE, ...location.state.course }
    : DEFAULT_COURSE;

  return (
    <div className=" bg-[#F9FAFB] min-h-full">
      {/* Back Link */}
      <button
        onClick={() => navigate(-1)}
        className="flex cursor-pointer items-center gap-1.5 text-[14px] text-blue-400 hover:text-blue-600 mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to the course
      </button>

      {/* Course Header */}
      <div className="mb-6">
        <CourseHeader
          title={course.title}
          description={course.description}
          image={course.image}
        />
      </div>

      {/* Stats Cards */}
      <div className="mb-6">
        <CourseStatsCards
          enrolledStudents={course.enrolled}
          totalEarning={course.totalEarning}
          nextLesson={course.nextLesson}
        />
      </div>

      {/* Tab Navigation */}
      <div className="mb-6">
        <CourseTabs activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {/* Tab Content */}
      {activeTab === "Students" && <StudentsTab />}
      {activeTab === "Lessons" && <LessonsTab />}
      {activeTab === "Resources" && <ResourcesTab />}
    </div>
  );
}
