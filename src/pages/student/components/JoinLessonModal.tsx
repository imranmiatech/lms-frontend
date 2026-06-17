import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Calendar, Clock, Camera, Mic, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useJoinStudentLessonMutation } from "@/redux/features/agora/agoraApi";
import { toast } from "react-hot-toast";

interface LessonData {
  image: string;
  title: string;
  mentor: string;
  date: string;
  duration: string;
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

  if (!lesson) return null;

  const handleJoin = async () => {
    try {
      // Assuming lesson.id is in format 'courseId:index' or similar, we extract the lessonId
      // Or if lesson.id is already the lessonId
      if (!lesson.id) {
        toast.error("Lesson ID is missing.");
        return;
      }
      
      const res = await joinLesson(lesson.id).unwrap();
      
      if (res.success && res.data.agora) {
        onOpenChange(false);
        navigate("/live-class", {
          state: {
            credentials: res.data.agora,
            role: "student",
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
            onClick={handleJoin}
            disabled={isLoading}
            className="flex-1 rounded-xl py-6 text-[16px] font-medium bg-[#13322B] hover:bg-[#0e2520] text-white"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Join now"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
