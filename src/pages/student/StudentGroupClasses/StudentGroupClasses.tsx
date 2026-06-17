import { useState } from "react";
import GroupClassCard, { GroupClassData } from "./components/GroupClassCard";
import { useGetStudentGroupClassesQuery } from "@/redux/features/studentDashboard/groupClasses/groupClassesApi";
import JoinLessonModal from "../components/JoinLessonModal";

export default function StudentGroupClasses() {
  const { data: response, isLoading } = useGetStudentGroupClassesQuery();
  const [selectedClass, setSelectedClass] = useState<GroupClassData | null>(null);

  if (isLoading) {
    return (
      <div className="w-full h-full flex flex-col">
        <div className="mb-8">
          <h1 className="text-[28px] font-semibold text-[#111827] mb-2">
            Group Classes
          </h1>
          <p className="text-[15px] text-[#6B7280]">
            Track your enrolled group courses and upcoming sessions
          </p>
        </div>
        <div className="text-gray-500 p-4">Loading group classes...</div>
      </div>
    );
  }

  const groupClasses: GroupClassData[] =
    response?.data?.map((course) => {
      const nextSession = course.upcomingSessions?.[0];
      return {
        courseId: course.courseId,
        nextSessionId: nextSession?.id,
        nextSessionTitle: nextSession?.title,
        nextSessionCurriculumIndex: nextSession?.curriculumIndex,
        image: course.image || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop",
        title: course.title,
        instructor: course.tutor.name,
        studentsCount: course.studentCount,
        nextSessionDate: nextSession ? `${nextSession.dateLabel}, ${nextSession.time}` : "No upcoming session",
        nextSessionDuration: course.durationLabel,
        progressPercent: course.progress.percentage,
        completedSessions: course.progress.completedSessions,
        totalSessions: course.progress.totalSessions,
        upcomingSessions: course.upcomingSessions.map((session) => ({
          title: session.title,
          date: `${session.dateLabel}, ${session.time}`,
        })),
        resources: course.resources.map((resource) => ({
          name: resource.name,
          url: resource.url,
        })),
        joinAvailable: nextSession?.joinAvailable || false,
      };
    }) || [];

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
        {groupClasses.length === 0 ? (
          <div className="text-gray-500 p-4 bg-gray-50 rounded-xl text-center border border-gray-100">
            No group classes found.
          </div>
        ) : (
          groupClasses.map((course, index) => (
            <GroupClassCard
              key={course.courseId || index}
              data={course}
              onJoin={setSelectedClass}
            />
          ))
        )}
      </div>

      <JoinLessonModal
        open={!!selectedClass}
        onOpenChange={(open) => !open && setSelectedClass(null)}
        lesson={
          selectedClass
            ? {
                id: selectedClass.nextSessionId || selectedClass.courseId,
                courseId: selectedClass.courseId,
                curriculumIndex: selectedClass.nextSessionCurriculumIndex ?? 0,
                image: selectedClass.image,
                title: selectedClass.nextSessionTitle || selectedClass.title,
                courseTitle: selectedClass.title,
                mentor: selectedClass.instructor,
                date: selectedClass.nextSessionDate,
                duration: selectedClass.nextSessionDuration,
                tutor: { name: selectedClass.instructor },
              }
            : null
        }
      />
    </div>
  );
}
