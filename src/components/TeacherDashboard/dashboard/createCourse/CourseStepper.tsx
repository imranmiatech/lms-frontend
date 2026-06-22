// CourseStepper.tsx
import React from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Check } from "lucide-react";
import { COURSE_STEPS } from "./courseSteps";

const CourseStepper: React.FC = () => {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { courseId } = useParams<{ courseId?: string }>();

  // Determine if we're in edit mode
  const isEditMode = courseId !== undefined;
  const basePathPrefix = isEditMode
    ? `/teacher/edit-course/${courseId}`
    : `/teacher/create-course`;

  // Map COURSE_STEPS to actual paths based on mode
  const steps = COURSE_STEPS.map((step) => ({
    ...step,
    path: step.path.replace("/teacher/create-course", basePathPrefix),
  }));

  const currentIndex = steps.findIndex((s) => s.path === pathname);

  const handleStepClick = (path: string) => {
    navigate(path + search);
  };

  return (
    <div className="w-full px-2 py-3 overflow-hidden">
      <div className="flex items-start justify-between w-full">
        {steps.map((step, idx) => {
          const completed = idx < currentIndex;
          const active = idx === currentIndex;

          return (
            <React.Fragment key={step.id}>
              <div
                className="flex flex-col items-center flex-shrink-0 cursor-pointer group"
                onClick={() => handleStepClick(step.path)}
              >
                <div
                  style={{
                    borderRadius: "50%",
                    padding: active ? "2px" : "0px",
                    backgroundColor: active ? "#FDDCB5" : "transparent",
                    transition: "all 0.3s ease",
                  }}
                  className="flex items-center justify-center"
                >
                  <div
                    style={{
                      borderRadius: "50%",
                      backgroundColor:
                        completed || active ? "#f97316" : "#e5e7eb",
                      color: completed || active ? "#ffffff" : "#9ca3af",
                      transition: "all 0.3s ease",
                    }}
                    className="
                      flex items-center justify-center font-bold
                      w-5 h-5 text-[9px]
                      sm:w-6 sm:h-6 sm:text-[10px]
                      md:w-7 md:h-7 md:text-[11px]
                      lg:w-8 lg:h-8 lg:text-[12px]
                      xl:w-9 xl:h-9 xl:text-[13px]
                    "
                  >
                    {completed ? (
                      <Check
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-4 lg:h-4"
                        style={{ strokeWidth: 4 }}
                      />
                    ) : (
                      step.id
                    )}
                  </div>
                </div>

                <span
                  style={{
                    color: completed || active ? "#f97316" : "#9ca3af",
                    fontWeight: 600,
                    transition: "all 0.3s ease",
                    maxWidth: "60px",
                    textAlign: "center",
                    wordBreak: "break-word",
                    whiteSpace: "normal",
                    lineHeight: 1.2,
                  }}
                  className="
                    mt-1
                    text-[7px]
                    sm:text-[8px]
                    md:text-[9px]
                    lg:text-[10px]
                    xl:text-[11px]
                  "
                >
                  {step.label}
                </span>
              </div>

              {idx < COURSE_STEPS.length - 1 && (
                <div
                  className="flex-1 mx-0.5 sm:mx-1 md:mx-1.5 lg:mx-2"
                  style={{
                    height: "2px",
                    alignSelf: "flex-start",
                    marginTop: "11px",
                    backgroundColor: idx < currentIndex ? "#f97316" : "#e5e7eb",
                    transition: "all 0.5s ease",
                    minWidth: "6px",
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default CourseStepper;
