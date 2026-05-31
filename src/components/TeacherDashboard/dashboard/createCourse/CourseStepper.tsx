import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { COURSE_STEPS } from "./courseSteps";

const CourseStepper: React.FC = () => {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const currentIndex = COURSE_STEPS.findIndex((s) => s.path === pathname);

  const handleStepClick = (path: string) => {
    navigate(path + search);
  };

  return (
    // px-1 ব্যবহার করা হয়েছে যাতে সাইড থেকে জায়গা কম নষ্ট হয়
    <div className="flex items-start justify-between w-full px-1 py-3 overflow-hidden">
      {COURSE_STEPS.map((step, idx) => {
        const completed = idx < currentIndex;
        const active = idx === currentIndex;

        return (
          <React.Fragment key={step.id}>
            <div
              className="flex flex-col items-center flex-shrink-0 cursor-pointer"
              style={{ width: "fit-content" }}
              onClick={() => handleStepClick(step.path)}
            >
              {/* Outer glow ring */}
              <div
                style={{
                  borderRadius: "50%",
                  padding: active ? "2px" : "0px",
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
                    fontWeight: "700",
                    backgroundColor:
                      completed || active ? "#f97316" : "#e5e7eb",
                    color: completed || active ? "#ffffff" : "#9ca3af",
                    transition: "all 0.3s ease",
                  }}
                  // সাইজ আরও কমিয়ে w-5/h-5 করা হয়েছে মোবাইল স্ক্রিনের জন্য
                  className="w-5 h-5 text-[9px] sm:w-7 sm:h-7 sm:text-[11px] md:w-9 md:h-9 md:text-[13px]"
                >
                  {completed ? (
                    <Check
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-[15px] md:h-[15px]"
                      style={{ strokeWidth: 4 }}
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
                  fontWeight: 600,
                }}
                // ফন্ট সাইজ কমিয়ে text-[7px] করা হয়েছে যাতে ৫টি একসাথে আটে
                className="mt-1 text-[7px] xs:text-[8px] sm:text-[10px] md:text-[11px]"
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
                  // মার্জিন কমানো হয়েছে
                  marginBottom: "16px",
                  marginLeft: "2px",
                  marginRight: "2px",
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
