import React from "react";
import { useNavigate } from "react-router-dom";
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

  return (
    <div className="flex items-center justify-between mt-6">
      {prevPath ? (
        <button
          onClick={() => navigate(prevPath)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Previous
        </button>
      ) : (
        <div />
      )}

      <button
        onClick={() => {
          onNext?.();
          navigate(nextPath);
        }}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors"
      >
        {nextLabel} <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default StepNavButtons;
