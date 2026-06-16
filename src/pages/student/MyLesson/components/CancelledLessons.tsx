import LessonCard from "../../components/LessonCard";
import { StudentLesson } from "@/redux/features/studentDashboard/lessons/lessonApi";

interface CancelledLessonsProps {
  lessons: StudentLesson[];
  isLoading: boolean;
}

export default function CancelledLessons({ lessons, isLoading }: CancelledLessonsProps) {
  if (isLoading) {
    return <div className="text-gray-500 p-4">Loading cancelled lessons...</div>;
  }

  if (!lessons || lessons.length === 0) {
    return <div className="text-gray-500 p-4 bg-gray-50 rounded-xl text-center border border-gray-100 mt-4">No cancelled lessons found.</div>;
  }

  return (
    <div className="flex flex-col gap-4">
      {lessons.map((lesson) => (
        <LessonCard
          key={lesson.id}
          image={lesson.image || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=300&fit=crop"}
          title={lesson.title || lesson.courseTitle}
          mentor={lesson.tutor.name}
          badgeType={lesson.lessonType}
          status="Cancelled"
          date={`${lesson.dateLabel}, ${lesson.timeLabel.split(" - ")[0]}`}
          duration={`${lesson.durationMinutes} min`}
        />
      ))}
    </div>
  );
}
