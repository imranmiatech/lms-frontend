import React from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  BookOpen,
  Calendar,
  Clock,
  CalendarDays,
  Globe,
  ArrowLeft,
  ArrowRight,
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

  const detailRows = [
    {
      icon: <BookOpen className="w-4 h-4 text-gray-400" />,
      label: "Course title",
      value: "May 20, 2026",
    },
    {
      icon: <Calendar className="w-4 h-4 text-gray-400" />,
      label: "Starts",
      value: "May 20, 2026, 2:00 pm (EST.)",
    },
    {
      icon: <Clock className="w-4 h-4 text-gray-400" />,
      label: "Duration",
      value: "6 week",
    },
    {
      icon: <CalendarDays className="w-4 h-4 text-gray-400" />,
      label: "Schedule",
      value: "Tue & Thu · 6:00 PM – 8:00 PM (EDT)",
    },
    {
      icon: <Globe className="w-4 h-4 text-gray-400" />,
      label: "Language",
      value: "English",
    },
  ];

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        {/* Ready to Publish header */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 rounded-full bg-gray-900 flex items-center justify-center mb-4">
            <CheckCircle2 className="w-7 h-7 text-white" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Ready to Publish!</h2>
          <p className="text-sm text-gray-500 mt-1 text-center max-w-sm">
            Your course is set up and ready to go live. Students can enroll
            immediately after publishing.
          </p>
        </div>

        {/* Summary card */}
        <div className="border border-gray-200 rounded-2xl p-5">
          {/* Price */}
          <div className="mb-4">
            <p className="text-2xl font-bold text-orange-500">$169</p>
            <p className="text-xs text-gray-500 mt-0.5">Per student</p>
          </div>

          {/* Detail rows */}
          <div className="flex flex-col gap-3 mb-5">
            {detailRows.map((row, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  {row.icon}
                  {row.label}
                </div>
                <span className="text-sm font-medium text-gray-800">
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div className="border-t border-gray-100 pt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
            <div className="flex flex-col gap-2">
              {BENEFITS_LEFT.map((b, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                  <span className="text-sm text-gray-700">{b}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              {BENEFITS_RIGHT.map((b, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                  <span className="text-sm text-gray-700">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Nav buttons — custom here because last step has "Publish courses" label */}
      <div className="flex items-center justify-between mt-6">
        <button
          onClick={() => navigate("/teacher/create-course/pricing-capacity")}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Previous
        </button>
        <button
          onClick={() => alert("Course published!")}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          Publish courses <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </>
  );
};

export default PublishPreview;
