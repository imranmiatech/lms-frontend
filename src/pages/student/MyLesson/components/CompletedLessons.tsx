import { useState } from "react";
import LessonCard from "../../components/LessonCard";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import ReviewModal from "../../components/ReviewModal";

export default function CompletedLessons() {
  type Lesson = {
    image: string;
    title: string;
    mentor: string;
    badgeType: "Private" | "Group";
    date: string;
    duration: string;
    rating: string | null;
    reviewStatus: string;
  };

  const [selectedLessonForReview, setSelectedLessonForReview] =
    useState<Lesson | null>(null);

  const lessons = [
    {
      image:
        "https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=500&h=300&fit=crop",
      title: "JavaScript Advanced Concepts",
      mentor: "David Chen",
      badgeType: "Group" as const,
      date: "Mar 18, 3 pm - 4 pm",
      duration: "60 min",
      rating: "5/5",
      reviewStatus: "view",
    },
    {
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop",
      title: "Spanish Grammar",
      mentor: "David Chen",
      badgeType: "Private" as const,
      date: "Mar 17, 3 pm - 4 pm",
      duration: "60 min",
      rating: "5/5",
      reviewStatus: "give",
    },
    {
      image:
        "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=500&h=300&fit=crop",
      title: "Web Development Bootcamp - Session 13",
      mentor: "David Chen",
      badgeType: "Group" as const,
      date: "Mar 18, 3 pm - 4 pm",
      duration: "60 min",
      rating: "5/5",
      reviewStatus: "view",
    },
  ];

  return (
    <>
      <div className="flex flex-col gap-4">
        {lessons.map((lesson, i) => (
          <LessonCard
            key={i}
            image={lesson.image}
            title={lesson.title}
            mentor={lesson.mentor}
            badgeType={lesson.badgeType}
            status="Completed"
            date={lesson.date}
            duration={lesson.duration}
            rating={lesson.rating}
            actionButton={
              lesson.reviewStatus === "view" ? (
                <Button className="w-full sm:w-auto bg-[#A3B0B9] hover:bg-[#8d9ba4] text-white rounded-lg px-5 py-5 flex items-center gap-2 shadow-none font-medium transition-colors">
                  <Star size={16} strokeWidth={2.5} />
                  View Review
                </Button>
              ) : (
                <Button
                  onClick={() => setSelectedLessonForReview(lesson)}
                  className="w-full sm:w-auto bg-[#f97316] hover:bg-[#e86a10] text-white rounded-lg px-5 py-5 flex items-center gap-2 shadow-none font-medium transition-colors"
                >
                  <Star size={16} strokeWidth={2.5} />
                  Give Review
                </Button>
              )
            }
          />
        ))}
      </div>

      <ReviewModal
        open={!!selectedLessonForReview}
        onOpenChange={(open) => !open && setSelectedLessonForReview(null)}
        lesson={selectedLessonForReview}
      />
    </>
  );
}
