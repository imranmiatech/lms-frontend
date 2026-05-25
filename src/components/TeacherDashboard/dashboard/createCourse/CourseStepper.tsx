import React from "react";
import { useLocation } from "react-router-dom";
import { Check } from "lucide-react";
import { COURSE_STEPS } from "./courseSteps";

const CourseStepper: React.FC = () => {
  const { pathname } = useLocation();
  const currentIndex = COURSE_STEPS.findIndex((s) => s.path === pathname);

  return (
    <div className="flex items-center w-full">
      {COURSE_STEPS.map((step, idx) => {
        const completed = idx < currentIndex;
        const active = idx === currentIndex;

        return (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold
                  ${completed || active ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-500"}`}
              >
                {completed ? <Check className="w-4 h-4 stroke-[3]" /> : step.id}
              </div>
              <span
                className={`mt-1.5 text-xs font-medium whitespace-nowrap
                  ${completed || active ? "text-orange-500" : "text-gray-400"}`}
              >
                {step.label}
              </span>
            </div>

            {idx < COURSE_STEPS.length - 1 && (
              <div
                className={`flex-1 h-[2px] mx-2 mb-5 rounded
                  ${idx < currentIndex ? "bg-orange-500" : "bg-gray-200"}`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default CourseStepper;
