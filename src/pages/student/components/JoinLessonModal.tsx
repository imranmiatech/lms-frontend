import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Calendar, Clock, Camera, Mic, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useJoinStudentLessonMutation } from "@/redux/features/agora/agoraApi";
import { useAppSelector } from "@/redux/hooks/redux-hook";

interface LessonData {
  id?: string;
  courseId?: string;
  curriculumIndex?: number;
  image: string;
  title: string;
  courseTitle?: string;
  mentor: string;
  date: string;
  duration: string;
  tutor?: {
    name?: string;
  };
}

interface JoinLessonModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lesson: LessonData | null;
}

export default function JoinLessonModal({
  open,
  onOpenChange,
  lesson,
}: JoinLessonModalProps) {
  const navigate = useNavigate();
  const [joinLesson, { isLoading }] = useJoinStudentLessonMutation();
  const user = useAppSelector((state) => state.auth.user);

  if (!lesson) return null;

  const handleJoinLesson = async () => {
    if (!lesson.courseId && !lesson.id) {
      toast.error("Lesson ID is missing.");
      return;
    }

    try {
      // The API endpoint usually takes the lesson string identifier
      const lessonId = lesson.id || lesson.courseId;
      if (!lessonId) return;

      const res = await joinLesson(lessonId).unwrap();

      if (res.success && res.data.agora) {
        onOpenChange(false);
        navigate("/live-class", {
          state: {
            agoraCredentials: res.data.agora,
            screenShareCredentials: res.data.screenShare,
            role: "student",
            lessonDetails: {
              title: lesson.title,
              mentor: lesson.mentor || lesson.tutor?.name || "Tutor",
              student: user?.name || "Student",
            },
            roomContext: {
              roomType: "GROUP",
              courseId: lesson.courseId || lesson.id,
              curriculumIndex: lesson.curriculumIndex || 0,
            },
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
        <DialogTitle className="sr-only">Join Lesson</DialogTitle>

        {/* Header - Course Info */}
        <div className="flex flex-col sm:flex-row items-start gap-5">
          <div className="w-full sm:w-[150px] h-[100px] rounded-[20px] overflow-hidden shrink-0 shadow-sm">
            <img
              src={lesson.image}
              alt={lesson.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col pt-1">
            <h3 className="text-[22px] font-semibold text-[#111827] mb-1.5 leading-tight">
              {lesson.title}
            </h3>
            <p className="text-[15px] text-[#4B5563] mb-3">
              with{" "}
              <span className="text-[#f97316] font-medium">
                {lesson.mentor}
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-5 text-[14px] text-[#4B5563]">
              <div className="flex items-center gap-2">
                <Calendar
                  size={18}
                  className="text-[#6B7280]"
                  strokeWidth={2}
                />
                <span className="font-medium text-[#374151]">
                  {lesson.date}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-[#6B7280]" strokeWidth={2} />
                <span className="font-medium text-[#374151]">
                  {lesson.duration}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Status Section */}
        <div className="flex flex-col gap-4 mt-2">
          <h2 className="text-[22px] font-medium text-[#111827]">
            Ready to join ?
          </h2>
          <div className="flex flex-col gap-3">
            <div className="bg-[#F3F4F6] rounded-xl p-4 flex items-center gap-3 text-[#374151]">
              <Camera size={20} className="text-[#13322B]" />
              <span className="font-medium">Camera is ready</span>
            </div>
            <div className="bg-[#F3F4F6] rounded-xl p-4 flex items-center gap-3 text-[#374151]">
              <Mic size={20} className="text-[#13322B]" />
              <span className="font-medium">Microphone is ready</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center gap-4 mt-4">
          <Button
            variant="outline"
            className="flex-1 rounded-xl py-6 text-[16px] font-medium border-[#D1D5DB] hover:bg-gray-50 text-[#111827]"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            className="flex-1 rounded-xl py-6 text-[16px] font-medium bg-[#13322B] hover:bg-[#0e2520] text-white"
            onClick={handleJoinLesson}
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Join now"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
