import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { COURSE_STEPS } from "./courseSteps";

const CourseStepper: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const currentIndex = COURSE_STEPS.findIndex((s) => s.path === pathname);

  return (
    <div className="flex items-start w-full overflow-hidden px-2 py-3">
      {COURSE_STEPS.map((step, idx) => {
        const completed = idx < currentIndex;
        const active = idx === currentIndex;

        return (
          <React.Fragment key={step.id}>
            <div
              className="flex flex-col items-center flex-shrink-0 cursor-pointer"
              onClick={() => navigate(step.path)}
            >
              {/* Outer glow ring — only when active */}
              <div
                style={{
                  borderRadius: "50%",
                  padding: active ? "3px" : "0px",
                  backgroundColor: active ? "#FDDCB5" : "transparent",
                  transition: "all 0.3s ease",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                className="sm:p-[3px] md:p-[5px]"
              >
                <div
                  style={{
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "600",
                    backgroundColor:
                      completed || active ? "#f97316" : "#e5e7eb",
                    color: completed || active ? "#ffffff" : "#9ca3af",
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                  className="w-6 h-6 text-[10px] sm:w-7 sm:h-7 sm:text-[11px] md:w-9 md:h-9 md:text-[13px]"
                >
                  {completed ? (
                    <Check
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-[15px] md:h-[15px]"
                      style={{ strokeWidth: 3 }}
                    />
                  ) : (
                    step.id
                  )}
                </div>
              </div>

              {/* Label */}
              <span
                style={{
                  color: completed || active ? "#f97316" : "#9ca3af",
                  transition: "color 0.3s ease",
                  whiteSpace: "nowrap",
                  fontWeight: 500,
                }}
                className="mt-1 text-[8px] sm:text-[9px] md:text-[11px]"
              >
                {step.label}
              </span>
            </div>

            {/* Connector line */}
            {idx < COURSE_STEPS.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: "2px",
                  borderRadius: "2px",
                  alignSelf: "center",
                  backgroundColor: idx < currentIndex ? "#f97316" : "#e5e7eb",
                  transition: "background-color 0.5s ease",
                  minWidth: "4px",
                  margin: "0 3px",
                  marginBottom: "18px",
                }}
                className="sm:mx-[4px] sm:mb-[20px] md:mx-[6px] md:mb-[22px]"
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default CourseStepper;
