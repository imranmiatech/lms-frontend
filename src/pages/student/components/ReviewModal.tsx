import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { BadgeCheck, Star, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudentLesson, useSubmitReviewMutation } from "@/redux/features/studentDashboard/lessons/lessonApi";
import { toast } from "sonner";

interface ReviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lesson: StudentLesson | null;
}

export default function ReviewModal({
  open,
  onOpenChange,
  lesson,
}: ReviewModalProps) {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewText, setReviewText] = useState("");

  const [submitReview, { isLoading }] = useSubmitReviewMutation();

  const hasReview = !!lesson?.review;

  useEffect(() => {
    if (open && lesson) {
      if (hasReview) {
        setRating(lesson.review.rating || 0);
        setReviewText(lesson.review.comment || "");
      } else {
        setRating(0);
        setReviewText("");
      }
    }
  }, [open, lesson, hasReview]);

  if (!lesson) return null;

  const isFormValid = rating > 0 && !hasReview;

  const handleSubmit = async () => {
    if (!isFormValid || isLoading) return;
    try {
      await submitReview({
        lessonId: lesson.id,
        data: {
          rating,
          comment: reviewText.trim(),
        },
      }).unwrap();
      toast.success("Review submitted successfully");
      onOpenChange(false);
    } catch (error) {
      console.error("Failed to submit review:", error);
      toast.error("Failed to submit review. Please try again.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[560px] p-0 rounded-[20px] bg-white border border-gray-200 shadow-xl overflow-hidden"
        showCloseButton={false}
      >
        {/* Header Section */}
        <div className="flex items-start justify-between p-6 pb-4">
          <div>
            <DialogTitle className="text-[22px] font-semibold text-[#111827] mb-1">
              {hasReview ? "Your Review" : "Rate This Lesson"}
            </DialogTitle>
            <p className="text-[15px] text-[#4B5563]">
              {hasReview ? "Feedback you provided for this lesson" : "Your feedback helps other students"}
            </p>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="text-gray-500 hover:text-gray-700 transition-colors p-1"
            disabled={isLoading}
          >
            <X size={24} strokeWidth={1.5} />
          </button>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-gray-200 w-[calc(100%-48px)] mx-auto" />

        <div className="p-6 pt-5 flex flex-col gap-6">
          {/* Mentor Info */}
          <div className="flex items-center gap-4">
            <div className="w-[84px] h-[84px] rounded-[16px] overflow-hidden shrink-0 bg-[#F3B7B7]">
              {/* Mentor Image (using course image as placeholder if no mentor image provided) */}
              <img
                src={lesson.image}
                alt={lesson.tutor?.name || "Mentor"}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 mb-1">
                <h3 className="text-[24px] font-semibold text-[#0E3128] leading-tight">
                  {lesson.tutor?.name || "Mentor"}
                </h3>
                <BadgeCheck size={20} className="text-white fill-[#2563EB]" />
              </div>
              <p className="text-[14px] text-[#4B5563] leading-relaxed">
                {lesson.tutor?.bio || "Passionate about making complex concepts simple."}
              </p>
            </div>
          </div>

          {/* Textarea */}
          <div className="flex flex-col gap-2">
            <label className="text-[17px] font-medium text-[#111827]">
              {hasReview ? "Your review" : "Type review"}
            </label>
            <textarea
              className={`w-full h-[140px] bg-[#F3F4F6] rounded-xl p-4 text-[15px] text-[#111827] placeholder:text-[#9CA3AF] resize-none outline-none focus:ring-1 focus:ring-gray-300 transition-all ${
                hasReview ? "cursor-default opacity-80" : ""
              }`}
              placeholder="This is really impressive course"
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              disabled={hasReview || isLoading}
            />
          </div>

          {/* Star Rating */}
          <div className="flex flex-col items-center gap-3 mt-2">
            <p className="text-[16px] font-medium text-[#374151]">
              {hasReview ? "Your overall rating" : "How would you rate this lesson overall?"}
            </p>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`focus:outline-none transition-transform ${
                    hasReview ? "cursor-default" : "hover:scale-110 active:scale-95"
                  }`}
                  onMouseEnter={() => !hasReview && setHoverRating(star)}
                  onMouseLeave={() => !hasReview && setHoverRating(0)}
                  onClick={() => !hasReview && setRating(star)}
                  disabled={hasReview || isLoading}
                >
                  <Star
                    size={38}
                    className={`transition-colors duration-200 ${
                      star <= (hasReview ? rating : (hoverRating || rating))
                        ? "text-[#F59E0B] fill-[#F59E0B]"
                        : "text-[#E5E7EB] fill-[#E5E7EB]"
                    }`}
                  />
                </button>
              ))}
            </div>
            {!hasReview && (
              <p className="text-[16px] text-[#9CA3AF] font-medium">
                Tap a star to rate
              </p>
            )}
          </div>

          {/* Submit Button */}
          {!hasReview && (
            <Button
              className={`w-full rounded-xl py-6 text-[17px] font-medium transition-colors mt-2 ${
                isFormValid
                  ? "bg-[#EB8338] hover:bg-[#d67631] text-white"
                  : "bg-[#9BA3B5] text-white cursor-not-allowed hover:bg-[#9BA3B5]"
              }`}
              disabled={!isFormValid || isLoading}
              onClick={handleSubmit}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit review"
              )}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
