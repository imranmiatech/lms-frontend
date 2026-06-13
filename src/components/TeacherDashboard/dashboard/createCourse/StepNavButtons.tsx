// StepNavButtons.tsx
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface StepNavButtonsProps {
  prevPath?: string;
  nextPath: string;
  nextLabel?: string;
  onNext?: () => Promise<void> | void;
  isLoading?: boolean;
}

const StepNavButtons: React.FC<StepNavButtonsProps> = ({
  prevPath,
  nextPath,
  nextLabel = "Next",
  onNext,
  isLoading = false,
}) => {
  const navigate = useNavigate();
  const { search } = useLocation();

  const handleNext = async () => {
    if (onNext) {
      await onNext();
    } else {
      navigate(nextPath + search);
    }
  };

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
        onClick={handleNext}
        disabled={isLoading}
        className="flex cursor-pointer items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gray-900 text-white text-xs sm:text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? "Saving..." : nextLabel}{" "}
        {!isLoading && (
          <ArrowRight className="w-3.5 h-3.5 cursor-pointer sm:w-4 sm:h-4" />
        )}
      </button>
    </div>
  );
};

export default StepNavButtons;
