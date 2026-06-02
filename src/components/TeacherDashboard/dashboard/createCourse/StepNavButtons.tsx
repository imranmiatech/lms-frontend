import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface StepNavButtonsProps {
  prevPath?: string;
  nextPath: string;
  nextLabel?: string;
  onNext?: () => void;
}

const StepNavButtons: React.FC<StepNavButtonsProps> = ({
  prevPath,
  nextPath,
  nextLabel = "Next",
  onNext,
}) => {
  const navigate = useNavigate();
  const { search } = useLocation();

  return (
    <div className="flex items-center justify-between mt-4 sm:mt-6">
      {prevPath ? (
        <button
          onClick={() => navigate(prevPath + search)}
          className="flex cursor-pointer items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 cursor-pointer sm:w-4 sm:h-4" />{" "}
          Previous
        </button>
      ) : (
        <div />
      )}

      <button
        onClick={() => {
          onNext?.();
          navigate(nextPath + search);
        }}
        className="flex cursor-pointer items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gray-900 text-white text-xs sm:text-sm font-medium hover:bg-gray-800 transition-colors"
      >
        {nextLabel}{" "}
        <ArrowRight className="w-3.5 h-3.5 cursor-pointer sm:w-4 sm:h-4" />
      </button>
    </div>
  );
};

export default StepNavButtons;
