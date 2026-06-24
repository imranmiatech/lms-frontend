// PublishPreview.tsx
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  CheckCircle2,
  BookOpen,
  Calendar,
  Clock,
  CalendarDays,
  Globe,
  ArrowLeft,
  ArrowRight,
  PartyPopper,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../../redux/hooks/redux-hook";
import { resetCourseForm } from "../../../../redux/features/TeacherDashApi/Createcourse/courseFormSlice";
import { usePublishCourseMutation } from "../../../../redux/features/TeacherDashApi/Createcourse/courseApi";
import { useCoursePath } from "./useCoursePath";
import type { RootState } from "@/redux/store";

interface DetailRow {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const PublishPreview: React.FC = () => {
  const navigate = useNavigate();
  const { search } = useLocation();
  const dispatch = useAppDispatch();
  const { basePath } = useCoursePath();

  const courseForm = useAppSelector((state: RootState) => state.courseForm);

  const [publishCourse, { isLoading: isPublishing }] =
    usePublishCourseMutation();
  const [isPublished, setIsPublished] = useState(false);

  /**
   * Formats an ISO date string into a human-readable date.
   * The backend returns "2026-07-06T00:00:00.000Z" — we parse and
   * display as "July 6, 2026".
   */
  const formatDate = (iso: string): string => {
    if (!iso) return "—";
    try {
      return new Date(iso).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return iso;
    }
  };

  /**
   * Formats a 24-hour time "14:00" to a display-friendly "2:00 PM".
   * The time field in redux is stored as "HH:MM" (24-hour) to match the API.
   */
  const formatTime = (time: string): string => {
    if (!time) return "";
    const [hourStr, minuteStr] = time.split(":");
    const hour = parseInt(hourStr, 10);
    const modifier = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 === 0 ? 12 : hour % 12;
    return `${displayHour}:${minuteStr} ${modifier}`;
  };

  const extraInfos: string[] = courseForm.extraInfos || [];

  const BENEFITS_LEFT: string[] = extraInfos.slice(
    0,
    Math.ceil(extraInfos.length / 2)
  );
  const BENEFITS_RIGHT: string[] = extraInfos.slice(
    Math.ceil(extraInfos.length / 2)
  );

  // Build the "Starts" label: "July 6, 2026, 2:00 PM (UTC-5 (EST))"
  const startsValue = courseForm.startDate
    ? `${formatDate(courseForm.startDate)}, ${formatTime(courseForm.time || "")} (${courseForm.timeZone || ""})`
    : "—";

  const detailRows: DetailRow[] = [
    {
      icon: (
        <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 shrink-0" />
      ),
      label: "Course title",
      value: courseForm.title || "—",
    },
    {
      icon: (
        <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 shrink-0" />
      ),
      label: "Starts",
      value: startsValue,
    },
    {
      icon: (
        <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 shrink-0" />
      ),
      label: "Duration",
      value: courseForm.courseDuration
        ? `${courseForm.courseDuration} week${courseForm.courseDuration > 1 ? "s" : ""}`
        : "—",
    },
    {
      icon: (
        <CalendarDays className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 shrink-0" />
      ),
      label: "Class Duration",
      value: courseForm.classDuration ? `${courseForm.classDuration} min` : "—",
    },
    {
      icon: (
        <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 shrink-0" />
      ),
      label: "Language",
      value: courseForm.language || "—",
    },
  ];

  const handlePublish = async (): Promise<void> => {
    if (!courseForm.courseId) {
      toast.error("Save the course before publishing.");
      return;
    }

    try {
      await publishCourse(courseForm.courseId).unwrap();
      toast.success("Course published successfully!");
      setIsPublished(true);
    } catch (error: unknown) {
      console.error(error);
      toast.error("Failed to publish course. Please try again.");
    }
  };

  const handleGoToDashboard = (): void => {
    dispatch(resetCourseForm());
    navigate("/teacher/dashboard");
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 md:p-8">
        <div className="flex flex-col items-center mb-6">
          <div
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mb-4"
            style={{ background: "linear-gradient(135deg, #0E3128, #185D4B)" }}
          >
            <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">
            Ready to Publish!
          </h2>
          <p className="text-xs sm:text-sm text-gray-700 mt-1 text-center max-w-sm">
            Your course is set up and ready to go live. Students can enroll
            immediately after publishing.
          </p>
        </div>

        <div className="border border-gray-200 rounded-2xl p-4 sm:p-5">
          <div className="mb-4">
            <p
              className="text-xl sm:text-2xl font-bold"
              style={{ color: "#0E3128" }}
            >
              ${courseForm.pricePerStudent || 0}
            </p>
            <p className="text-xs text-gray-700 mt-0.5">Per student</p>
          </div>

          <div className="flex flex-col gap-3 mb-5">
            {detailRows.map((row: DetailRow, index: number) => (
              <div
                key={index}
                className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-700 shrink-0">
                  {row.icon}
                  <span>{row.label}</span>
                </div>
                <span className="text-xs sm:text-sm font-medium text-gray-900 sm:text-right pl-5 sm:pl-0 leading-snug">
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {extraInfos.length > 0 && (
            <div className="border-t border-gray-100 pt-4 flex flex-col md:grid md:grid-cols-2 gap-x-6 gap-y-2">
              <div className="flex flex-col gap-2">
                {BENEFITS_LEFT.map((benefit: string, index: number) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-gray-900 leading-snug">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2 mt-2 md:mt-0">
                {BENEFITS_RIGHT.map((benefit: string, index: number) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-gray-900 leading-snug">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 sm:mt-6 gap-3">
        <button
          onClick={() => navigate(`${basePath}/pricing-capacity` + search)}
          className="flex cursor-pointer items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm font-medium text-gray-800 hover:bg-gray-50 transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" /> Previous
        </button>
        <button
          onClick={handlePublish}
          disabled={isPublishing}
          className="flex cursor-pointer items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-white text-xs sm:text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
          style={{ background: "linear-gradient(135deg, #0E3128, #185D4B)" }}
        >
          {isPublishing ? "Publishing..." : "Publish courses"}
          {!isPublishing && (
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          )}
        </button>
      </div>

      {isPublished && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl p-6 sm:p-10 max-w-sm w-full shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center mb-6">
              <PartyPopper className="w-10 h-10 text-orange-600" />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Congratulations!
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mb-8">
              Your course has been successfully published. It's now visible to
              students worldwide!
            </p>

            <div className="flex flex-col w-full gap-3">
              <button
                onClick={handleGoToDashboard}
                className="w-full cursor-pointer py-3 rounded-xl text-white font-semibold transition-transform active:scale-95"
                style={{
                  background: "linear-gradient(135deg, #0E3128, #185D4B)",
                }}
              >
                Go to Dashboard
              </button>
              <button
                onClick={() => setIsPublished(false)}
                className="w-full cursor-pointer py-3 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PublishPreview;