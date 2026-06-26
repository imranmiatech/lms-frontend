import { useState } from "react";
import { Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import LessonCard from "../../components/LessonCard";
import { useGetStudentDashboardNextLessonQuery } from "@/redux/features/studentDashboard/dashboard/dashboardApi";
import JoinLessonModal from "../../components/JoinLessonModal";
import { useNavigate } from "react-router-dom";

export default function NextLessonCard() {
  const { data: nextLessonData, isLoading } = useGetStudentDashboardNextLessonQuery();
  const nextLesson = nextLessonData?.data;
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-[#121417]">Next Lesson</h2>
        <button 
          onClick={() => navigate("/student/my-lesson")}
          className="text-sm font-medium text-[#f97316] hover:underline"
        >
          View all
        </button>
      </div>

      {isLoading ? (
        <div className="w-full h-[150px] flex items-center justify-center text-gray-400">Loading next lesson...</div>
      ) : nextLesson ? (
        <LessonCard
          image={nextLesson.image || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop"}
          title={nextLesson.courseTitle || nextLesson.title}
          mentor={nextLesson.tutor.name}
          status="Upcoming"
          date={nextLesson.date ? new Date(nextLesson.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }) + `, ${nextLesson.time}` : "TBD"}
          duration={nextLesson.duration?.label || "TBD"}
          cardClassName="bg-[#EBF4EE] border-[#EAF0EE]"
          actionButton={
            <Button 
              disabled={!nextLesson.canJoin}
              onClick={() => setIsJoinModalOpen(true)}
              className="w-full sm:w-auto bg-[#4B6B5F] hover:bg-[#3D574D] text-white rounded-xl px-6 py-5 flex items-center gap-2 shadow-sm font-medium transition-colors"
            >
              <Video size={18} strokeWidth={2.5} />
              Join
            </Button>
          }
        />
      ) : (
        <div className="w-full p-6 text-center text-gray-500 bg-gray-50 rounded-xl border border-gray-100">
          No upcoming lessons scheduled.
        </div>
      )}
      </div>

      <JoinLessonModal
        open={isJoinModalOpen}
        onOpenChange={setIsJoinModalOpen}
        lesson={
          nextLesson
            ? {
                id: nextLesson.id,
                courseId: nextLesson.courseId,
                curriculumIndex: nextLesson.curriculumIndex ?? 0,
                image:
                  nextLesson.image ||
                  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop",
                title: nextLesson.title || nextLesson.courseTitle,
                courseTitle: nextLesson.courseTitle,
                mentor: nextLesson.tutor.name,
                date: nextLesson.date
                  ? `${new Date(nextLesson.date).toLocaleDateString(
                      undefined,
                      {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      },
                    )}, ${nextLesson.time}`
                  : "TBD",
                duration: nextLesson.duration?.label || "TBD",
                tutor: nextLesson.tutor,
              }
            : null
        }
      />
    </>
  );
}
