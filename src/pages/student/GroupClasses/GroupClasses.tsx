import React from "react";
import GroupClassCard, { GroupClassData } from "./components/GroupClassCard";

export default function GroupClassesPage() {
  const groupClasses: GroupClassData[] = [
    {
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop",
      title: "JavaScript Advanced Concepts",
      instructor: "David Chen",
      studentsCount: 12,
      nextSessionDate: "Today, 3:00 pm",
      nextSessionDuration: "60 min",
      progressPercent: 60,
      completedSessions: 13,
      totalSessions: 20,
      upcomingSessions: [
        { title: "Session 14", date: "Tomorrow, 3:00 pm" },
        { title: "Session 15", date: "May 22, 3:00 pm" },
        { title: "Session 16", date: "May 23, 3:00 pm" },
      ],
      resources: [
        { name: "Course Syllabus.pdf", url: "#" },
        { name: "Week 1-5 Materials.zip", url: "#" },
        { name: "Code Examples.zip", url: "#" },
        { name: "Final Project Guide.pdf", url: "#" },
      ],
    },
    {
      image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=500&h=300&fit=crop",
      title: "Jazz Piano Fundamentals",
      instructor: "Michael Brown",
      studentsCount: 6,
      nextSessionDate: "Today, 3:00 pm",
      nextSessionDuration: "60 min",
      progressPercent: 40,
      completedSessions: 4,
      totalSessions: 10,
      upcomingSessions: [
        { title: "Session 14", date: "Tomorrow, 3:00 pm" },
        { title: "Session 14", date: "May 22, 3:00 pm" },
        { title: "Session 14", date: "May 23, 3:00 pm" },
      ],
      resources: [
        { name: "Course Syllabus.pdf", url: "#" },
        { name: "Week 1-5 Materials.zip", url: "#" },
        { name: "Code Examples.zip", url: "#" },
        { name: "Final Project Guide.pdf", url: "#" },
      ],
    },
  ];

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-[28px] font-semibold text-[#111827] mb-2">
          Group Classes
        </h1>
        <p className="text-[15px] text-[#6B7280]">
          Track your enrolled group courses and upcoming sessions
        </p>
      </div>

      {/* Cards List */}
      <div className="flex flex-col gap-2">
        {groupClasses.map((course, index) => (
          <GroupClassCard key={index} data={course} />
        ))}
      </div>
    </div>
  );
}
