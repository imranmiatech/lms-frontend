import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { BadgeCheck, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LessonData {
  image: string;
  title: string;
  mentor: string;
  date: string;
  duration: string;
}

interface ReviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lesson: LessonData | null;
}

export default function ReviewModal({
  open,
  onOpenChange,
  lesson,
}: ReviewModalProps) {
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [reviewText, setReviewText] = useState("");

  if (!lesson) return null;

  // The submit button is enabled if the user has given a rating
  const isFormValid = rating > 0;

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
              Rate This Lesson
            </DialogTitle>
            <p className="text-[15px] text-[#4B5563]">
              Your feedback helps other students
            </p>
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="text-gray-500 hover:text-gray-700 transition-colors p-1"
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
                alt={lesson.mentor}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 mb-1">
                <h3 className="text-[24px] font-semibold text-[#0E3128] leading-tight">
                  {lesson.mentor}
                </h3>
                <BadgeCheck size={20} className="text-white fill-[#2563EB]" />
              </div>
              <p className="text-[14px] text-[#4B5563] leading-relaxed">
                Passionate about making complex concepts simple. 8 years of
                teaching experience.
              </p>
            </div>
          </div>

          {/* Textarea */}
          <div className="flex flex-col gap-2">
            <label className="text-[17px] font-medium text-[#111827]">
              Type review
            </label>
            <textarea
              className="w-full h-[140px] bg-[#F3F4F6] rounded-xl p-4 text-[15px] text-[#111827] placeholder:text-[#9CA3AF] resize-none outline-none focus:ring-1 focus:ring-gray-300 transition-all"
              placeholder="This is really impressive course"
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
            />
          </div>

          {/* Star Rating */}
          <div className="flex flex-col items-center gap-3 mt-2">
            <p className="text-[16px] font-medium text-[#374151]">
              How would you rate this lesson overall?
            </p>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className="focus:outline-none transition-transform hover:scale-110 active:scale-95"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                >
                  <Star
                    size={38}
                    className={`transition-colors duration-200 ${
                      star <= (hoverRating || rating)
                        ? "text-[#F59E0B] fill-[#F59E0B]"
                        : "text-[#E5E7EB] fill-[#E5E7EB]"
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-[16px] text-[#9CA3AF] font-medium">
              Tap a star to rate
            </p>
          </div>

          {/* Submit Button */}
          <Button
            className={`w-full rounded-xl py-6 text-[17px] font-medium transition-colors mt-2 ${
              isFormValid
                ? "bg-[#EB8338] hover:bg-[#d67631] text-white"
                : "bg-[#9BA3B5] text-white cursor-not-allowed hover:bg-[#9BA3B5]"
            }`}
            disabled={!isFormValid}
          >
            Submit review
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
