import React from "react";
import LessonCard from "../../components/LessonCard";

export default function CancelledLessons() {
  const lessons = [
    {
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=300&fit=crop",
      title: "Mathematics Advanced",
      mentor: "David Chen",
      badgeType: "Private" as const,
      date: "Today, 3:00 pm",
      duration: "60 min",
    },
    {
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop",
      title: "JavaScript Advanced Concepts",
      mentor: "David Chen",
      badgeType: "Private" as const,
      date: "Today, 3:00 pm",
      duration: "60 min",
    },
    {
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&h=300&fit=crop",
      title: "French Conversation",
      mentor: "David Chen",
      badgeType: "Group" as const,
      date: "Today, 3:00 pm",
      duration: "60 min",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      {lessons.map((lesson, i) => (
        <LessonCard
          key={i}
          image={lesson.image}
          title={lesson.title}
          mentor={lesson.mentor}
          badgeType={lesson.badgeType}
          status="Cancelled"
          date={lesson.date}
          duration={lesson.duration}
        />
      ))}
    </div>
  );
}
