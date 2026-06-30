import React from "react";
import { Calendar, Clock, Star, BookOpen } from "lucide-react";

interface LessonCardProps {
  image?: string | null;
  title: string;
  mentor: string;
  badgeType?: "Private" | "Group";
  status: "Upcoming" | "Completed" | "Cancelled";
  date: string;
  duration: string;
  rating?: string;
  actionButton?: React.ReactNode;
  cardClassName?: string;
}

export default function LessonCard({
  image,
  title,
  mentor,
  badgeType,
  status,
  date,
  duration,
  rating,
  actionButton,
  cardClassName,
}: LessonCardProps) {
  return (
    <div
      className={`rounded-3xl p-4 sm:p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 shadow-sm border border-gray-100 ${
        cardClassName || "bg-white"
      }`}
    >
      {/* Left: Image & Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 w-full">
        {/* Image */}
        <div className="w-full sm:w-[220px] h-[140px] rounded-2xl overflow-hidden shrink-0 shadow-sm bg-gray-100 flex items-center justify-center text-gray-400">
          {image ? (
            <img src={image} alt={title} className="w-full h-full object-cover" />
          ) : (
            <BookOpen size={48} strokeWidth={1.5} />
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-1">
            <h3 className="text-[20px] font-semibold text-gray-900 leading-tight">
              {title}
            </h3>
            {badgeType && (
              <span
                className={`px-3 py-1 text-[12px] font-medium rounded-full ${
                  badgeType === "Private"
                    ? "bg-[#F3E8FF] text-[#8B5CF6]"
                    : "bg-[#FCE7F3] text-[#EC4899]"
                }`}
              >
                {badgeType}
              </span>
            )}
          </div>

          <p className="text-[14px] text-gray-600 mb-4 mt-1">
            with <span className="text-[#f97316] font-medium">{mentor}</span>
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[14px] text-gray-600">
            <div className="flex items-center gap-2">
              <Calendar size={18} className="text-gray-500" strokeWidth={2} />
              <span className="font-medium">{date}</span>
            </div>

            <div className="flex items-center gap-2">
              <Clock size={18} className="text-gray-500" strokeWidth={2} />
              <span className="font-medium">{duration}</span>
            </div>

            {rating && (
              <div className="flex items-center gap-2 text-[#D97706]">
                <Star size={16} fill="currentColor" strokeWidth={0} />
                <span className="font-medium">You rated {rating}</span>
              </div>
            )}

            {status === "Cancelled" && (
              <div className="bg-[#FEE2E2] text-[#EF4444] px-3 py-1 rounded-full text-[12px] font-medium">
                Cancelled
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right: Action Button */}
      {actionButton && (
        <div className="w-full lg:w-auto mt-4 lg:mt-0 shrink-0 self-start sm:self-end lg:self-center">
          {actionButton}
        </div>
      )}
    </div>
  );
}
