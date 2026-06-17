import React, { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Camera, Mic, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  useGetTeacherJoinPreviewQuery,
  useJoinTeacherLessonMutation,
} from "@/redux/features/agora/agoraApi";
import type { PrivateLesson } from "@/redux/features/TeacherDashApi/PrivateLessons/privateLessonsTypes";

interface TeacherJoinLessonModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lesson: PrivateLesson | null;
}

export default function TeacherJoinLessonModal({
  open,
  onOpenChange,
  lesson,
}: TeacherJoinLessonModalProps) {
  const navigate = useNavigate();

  // Extract courseId and curriculumIndex from lesson.id
  // E.g., "61317580-5283-481a-b138-5264b15f7549-0"
  let courseId = "";
  let curriculumIndex = "";
  if (lesson && typeof lesson.id === "string" && lesson.id.includes("-")) {
    const lastDash = lesson.id.lastIndexOf("-");
    courseId = lesson.id.substring(0, lastDash);
    curriculumIndex = lesson.id.substring(lastDash + 1);
  } else if (lesson) {
    // Fallback if ID format is different
    courseId = lesson.id.toString();
    curriculumIndex = "0";
  }

  const { data: previewData, isLoading: isLoadingPreview } =
    useGetTeacherJoinPreviewQuery(
      { courseId, curriculumIndex },
      { skip: !open || !courseId }
    );

  const [joinLesson, { isLoading: isJoining }] = useJoinTeacherLessonMutation();

  if (!lesson) return null;

  const handleJoin = async () => {
    try {
      const res = await joinLesson({ courseId, curriculumIndex }).unwrap();

      if (res.success && res.data.agora) {
        onOpenChange(false);
        navigate("/live-class", {
          state: {
            agoraCredentials: res.data.agora,
            screenShareCredentials: res.data.screenShare,
            role: "teacher",
            lessonDetails: {
              title: res.data.lesson?.title || `Private Lesson with ${lesson.student?.name}`,
              mentor: "You (Teacher)",
            }
          },
        });
      } else {
        toast.error("Failed to retrieve join credentials.");
      }
    } catch (error) {
      console.error("Failed to join lesson:", error);
      toast.error("Failed to join the class. Please try again later.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[540px] p-6 sm:p-8 rounded-[28px] gap-8 bg-white border-none shadow-xl"
        showCloseButton={false}
      >
        <DialogTitle className="sr-only">Join Class Preview</DialogTitle>

        {isLoadingPreview ? (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <Loader2 className="w-8 h-8 text-[#F97316] animate-spin" />
            <p className="text-gray-500 font-medium">Loading preview...</p>
          </div>
        ) : (
          <>
            {/* Header - Course Info */}
            <div className="flex flex-col text-center">
              <h2 className="text-[22px] font-semibold text-[#111827] mb-2 leading-tight">
                {previewData?.data?.lesson?.title || `Private Lesson with ${lesson.student?.name}`}
              </h2>
              <p className="text-[#4B5563] text-sm mb-1">
                Scheduled for {previewData?.data?.lesson?.time || new Date(lesson.dateTime?.startsAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
              </p>
              <div className="bg-orange-50 text-orange-600 font-medium text-xs px-3 py-1 rounded-full mx-auto w-fit">
                Students Enrolled: {previewData?.data?.lesson?.enrolledStudents || 0}
              </div>
            </div>

            {/* Status Section */}
            <div className="flex flex-col gap-4 mt-2">
              <h3 className="text-[18px] font-medium text-[#111827]">
                Device Checks
              </h3>
              <div className="flex flex-col gap-3">
                <div className="bg-[#F3F4F6] rounded-xl p-4 flex items-center justify-between text-[#374151]">
                  <div className="flex items-center gap-3">
                    <Camera size={20} className="text-[#13322B]" />
                    <span className="font-medium">Camera</span>
                  </div>
                  <span className="text-sm font-semibold text-green-600 bg-green-100 px-2 py-0.5 rounded-md">
                    Ready
                  </span>
                </div>
                <div className="bg-[#F3F4F6] rounded-xl p-4 flex items-center justify-between text-[#374151]">
                  <div className="flex items-center gap-3">
                    <Mic size={20} className="text-[#13322B]" />
                    <span className="font-medium">Microphone</span>
                  </div>
                  <span className="text-sm font-semibold text-green-600 bg-green-100 px-2 py-0.5 rounded-md">
                    Ready
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-400 text-center mt-2">
                * Please ensure your camera and microphone are working properly before joining.
              </p>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center gap-4 mt-4">
              <Button
                variant="outline"
                className="flex-1 rounded-xl py-6 text-[16px] font-medium border-[#D1D5DB] hover:bg-gray-50 text-[#111827]"
                onClick={() => onOpenChange(false)}
                disabled={isJoining}
              >
                Cancel
              </Button>
              <Button
                onClick={handleJoin}
                disabled={isJoining}
                className="flex-1 rounded-xl py-6 text-[16px] font-medium bg-[#F97316] hover:bg-[#ea6c0c] text-white shadow-sm shadow-orange-200"
              >
                {isJoining ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  "Go Live"
                )}
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
