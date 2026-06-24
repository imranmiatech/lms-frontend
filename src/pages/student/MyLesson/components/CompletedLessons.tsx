import { useState } from "react";
import LessonCard from "../../components/LessonCard";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import ReviewModal from "../../components/ReviewModal";
import { StudentLesson } from "@/redux/features/studentDashboard/lessons/lessonApi";

interface CompletedLessonsProps {
  lessons: StudentLesson[];
  isLoading: boolean;
}

export default function CompletedLessons({ lessons, isLoading }: CompletedLessonsProps) {
  const [selectedLessonForReview, setSelectedLessonForReview] = useState<StudentLesson | null>(null);

  if (isLoading) {
    return <div className="text-gray-500 p-4">Loading completed lessons...</div>;
  }

  if (!lessons || lessons.length === 0) {
    return <div className="text-gray-500 p-4 bg-gray-50 rounded-xl text-center border border-gray-100 mt-4">No completed lessons found.</div>;
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        {lessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            image={lesson.image}
            title={lesson.title || lesson.courseTitle}
            mentor={lesson.tutor.name}
            badgeType={lesson.lessonType}
            status="Completed"
            date={`${lesson.dateLabel}, ${lesson.timeLabel}`}
            duration={`${lesson.durationMinutes} min`}
            rating={lesson.review ? `${lesson.review.rating}/5` : undefined}
            actionButton={
              lesson.review ? (
                <Button
                  onClick={() => setSelectedLessonForReview(lesson)}
                  className="w-full sm:w-auto bg-[#A3B0B9] hover:bg-[#8d9ba4] text-white rounded-lg px-5 py-5 flex items-center gap-2 shadow-none font-medium transition-colors"
                >
                  <Star size={16} strokeWidth={2.5} />
                  View Review
                </Button>
              ) : lesson.canReview ? (
                <Button
                  onClick={() => setSelectedLessonForReview(lesson)}
                  className="w-full sm:w-auto bg-[#f97316] hover:bg-[#e86a10] text-white rounded-lg px-5 py-5 flex items-center gap-2 shadow-none font-medium transition-colors"
                >
                  <Star size={16} strokeWidth={2.5} />
                  Give Review
                </Button>
              ) : null
            }
          />
        ))}
      </div>

      <ReviewModal
        open={!!selectedLessonForReview}
        onOpenChange={(open) => !open && setSelectedLessonForReview(null)}
        lesson={selectedLessonForReview as any}
      />
    </>
  );
}
