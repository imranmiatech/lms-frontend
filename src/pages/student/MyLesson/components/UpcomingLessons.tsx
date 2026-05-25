import { useState } from "react";
import LessonCard from "../../components/LessonCard";
import { Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import JoinLessonModal from "../../components/JoinLessonModal";

export default function UpcomingLessons() {
  type Lesson = {
    image: string;
    title: string;
    mentor: string;
    badgeType: "Private" | "Group";
    date: string;
    duration: string;
    active: boolean;
  };

  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const lessons = [
    {
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop",
      title: "JavaScript Advanced Concepts",
      mentor: "David Chen",
      badgeType: "Private" as const,
      date: "Today, 3:00 pm",
      duration: "60 min",
      active: true,
    },
    {
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop",
      title: "JavaScript Advanced Concepts",
      mentor: "David Chen",
      badgeType: "Private" as const,
      date: "Today, 4:00 pm",
      duration: "60 min",
      active: false,
    },
    {
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop",
      title: "JavaScript Advanced Concepts",
      mentor: "David Chen",
      badgeType: "Group" as const,
      date: "Today, 4:00 pm",
      duration: "60 min",
      active: false,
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
            status="Upcoming"
            date={lesson.date}
            duration={lesson.duration}
            actionButton={
              <Button
                onClick={() => setSelectedLesson(lesson)}
                className={`w-full sm:w-auto text-white rounded-xl px-6 py-5 flex items-center gap-2 shadow-sm font-medium transition-colors ${
                  lesson.active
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
        lesson={selectedLesson}
      />
    </>
  );
}
