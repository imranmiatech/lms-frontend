import { useState } from "react";
import LessonCard from "../../components/LessonCard";
import { Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import JoinLessonModal from "../../components/JoinLessonModal";
import { StudentLesson } from "@/redux/features/studentDashboard/lessons/lessonApi";

interface UpcomingLessonsProps {
  lessons: StudentLesson[];
  isLoading: boolean;
}

export default function UpcomingLessons({ lessons, isLoading }: UpcomingLessonsProps) {
  const [selectedLesson, setSelectedLesson] = useState<StudentLesson | null>(null);

  if (isLoading) {
    return <div className="text-gray-500 p-4">Loading upcoming lessons...</div>;
  }

  if (!lessons || lessons.length === 0) {
    return <div className="text-gray-500 p-4 bg-gray-50 rounded-xl text-center border border-gray-100 mt-4">No upcoming lessons found.</div>;
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        {lessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            image={lesson.image || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop"}
            title={lesson.title || lesson.courseTitle}
            mentor={lesson.tutor.name}
            badgeType={lesson.lessonType}
            status="Upcoming"
            date={`${lesson.dateLabel}, ${lesson.timeLabel.split(" - ")[0]}`}
            duration={`${lesson.durationMinutes} min`}
            actionButton={
              <Button
                onClick={() => setSelectedLesson(lesson)}
                className={`w-full sm:w-auto text-white rounded-xl px-6 py-5 flex items-center gap-2 shadow-sm font-medium transition-colors ${
                  lesson.joinAvailable
                    ? "bg-[#0E3128] hover:bg-[#0a231c]"
                    : "bg-[#6B837A] hover:bg-[#586c64]"
                }`}
              >
                <Video size={18} strokeWidth={2.5} />
                Join
              </Button>
            }
          />
        ))}
      </div>

      <JoinLessonModal
        open={!!selectedLesson}
        onOpenChange={(open) => !open && setSelectedLesson(null)}
        lesson={
          selectedLesson
            ? {
                id: selectedLesson.id,
                courseId: selectedLesson.courseId,
                curriculumIndex: selectedLesson.curriculumIndex,
                image:
                  selectedLesson.image ||
                  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop",
                title: selectedLesson.title || selectedLesson.courseTitle,
                courseTitle: selectedLesson.courseTitle,
                mentor: selectedLesson.tutor.name,
                date: `${selectedLesson.dateLabel}, ${
                  selectedLesson.timeLabel.split(" - ")[0]
                }`,
                duration: `${selectedLesson.durationMinutes} min`,
                tutor: selectedLesson.tutor,
              }
            : null
        }
      />
    </>
  );
}
