import React, { useState } from "react"; // useState যোগ করা হয়েছে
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
  PartyPopper, // নতুন আইকন
} from "lucide-react";

const BENEFITS_LEFT = [
  "8 live sessions per week",
  "Certificate of completion",
  "Private Discord community",
];
const BENEFITS_RIGHT = [
  "Portfolio of 4 real projects",
  "Lifetime access to recordings",
  "1-on-1 office hours with David",
];

const PublishPreview: React.FC = () => {
  const navigate = useNavigate();
  const { search } = useLocation();

  // Modal এর জন্য state
  const [isPublished, setIsPublished] = useState(false);

  const detailRows = [
    {
      icon: (
        <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 shrink-0" />
      ),
      label: "Course title",
      value: "May 20, 2026",
    },
    {
      icon: (
        <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 shrink-0" />
      ),
      label: "Starts",
      value: "May 20, 2026, 2:00 pm (EST.)",
    },
    {
      icon: (
        <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 shrink-0" />
      ),
      label: "Duration",
      value: "6 week",
    },
    {
      icon: (
        <CalendarDays className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 shrink-0" />
      ),
      label: "Schedule",
      value: "Tue & Thu · 6:00 PM – 8:00 PM (EDT)",
    },
    {
      icon: (
        <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-500 shrink-0" />
      ),
      label: "Language",
      value: "English",
    },
  ];

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 md:p-8">
        {/* Ready to Publish header */}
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

        {/* Summary card */}
        <div className="border border-gray-200 rounded-2xl p-4 sm:p-5">
          {/* Price */}
          <div className="mb-4">
            <p
              className="text-xl sm:text-2xl font-bold"
              style={{ color: "#0E3128" }}
            >
              $169
            </p>
            <p className="text-xs text-gray-700 mt-0.5">Per student</p>
          </div>

          {/* Detail rows */}
          <div className="flex flex-col gap-3 mb-5">
            {detailRows.map((row, i) => (
              <div
                key={i}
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

          {/* Benefits */}
          <div className="border-t border-gray-100 pt-4 flex flex-col md:grid md:grid-cols-2 gap-x-6 gap-y-2">
            <div className="flex flex-col gap-2">
              {BENEFITS_LEFT.map((b, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-gray-900 leading-snug">
                    {b}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2 mt-2 md:mt-0">
              {BENEFITS_RIGHT.map((b, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-gray-900 leading-snug">
                    {b}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Nav buttons */}
      <div className="flex items-center justify-between mt-4 sm:mt-6 gap-3">
        <button
          onClick={() =>
            navigate("/teacher/create-course/pricing-capacity" + search)
          }
          className="flex cursor-pointer items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm font-medium text-gray-800 hover:bg-gray-50 transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" /> Previous
        </button>
        <button
          onClick={() => setIsPublished(true)} // Modal ওপেন করবে
          className="flex cursor-pointer items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-white text-xs sm:text-sm font-medium transition-opacity hover:opacity-90 whitespace-nowrap"
          style={{ background: "linear-gradient(135deg, #0E3128, #185D4B)" }}
        >
          Publish courses{" "}
          <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
        </button>
      </div>

      {/* --- SUCCESS MODAL --- */}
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
                onClick={() => navigate("/teacher/dashboard")}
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
