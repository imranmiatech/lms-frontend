import { useState } from "react";
import brandLogo from "@/assets/brand_logo.png";
import StepOneBasicInfo from "./components/StepOneBasicInfo";
import StepTwoProfileInfo from "./components/StepTwoProfileInfo";
import ApplicationSubmitted from "./components/ApplicationSubmitted";
import AccountApproved from "./components/AccountApproved";

const TeacherProfileSetup = () => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);

  if (currentStep === 3) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] font-sans pb-16 flex flex-col pt-8 sm:pt-12 px-4 sm:px-6">
        <div className="max-w-[1000px] w-full mx-auto mb-10">
          <img
            src={brandLogo}
            alt="Braens Logo"
            className="w-[100px] sm:w-[120px] h-auto"
          />
        </div>
        <ApplicationSubmitted onNext={() => setCurrentStep(4)} />
      </div>
    );
  }

  if (currentStep === 4) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] font-sans pb-16 flex flex-col pt-8 sm:pt-12 px-4 sm:px-6">
        <div className="max-w-[1000px] w-full mx-auto mb-10">
          <img
            src={brandLogo}
            alt="Braens Logo"
            className="w-[100px] sm:w-[120px] h-auto"
          />
        </div>
        <AccountApproved />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans pb-16">
      {/* Header */}
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-6 sm:pt-8 flex justify-between items-start">
        <img
          src={brandLogo}
          alt="Braens Logo"
          className="w-[100px] sm:w-[120px] h-auto"
        />
        <span className="text-[#E68A45] text-[15px] sm:text-[16px] font-medium mt-2">
          Step {currentStep} out of 2
        </span>
      </div>

      {/* Main Content */}
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 mt-8 sm:mt-12">
        <h1 className="text-[28px] sm:text-[32px] font-semibold text-[#111111] mb-2">
          Let’s set up your profile
        </h1>
        <p className="text-[#6B7280] text-[15px] mb-8">
          Please set-up your profile with valid and necessary data.
        </p>

        <div className="bg-white rounded-[16px] p-6 sm:p-10 shadow-[0px_2px_4px_rgba(0,0,0,0.02)] border border-[#F3F4F6]">
          {currentStep === 1 ? (
            <StepOneBasicInfo onNext={() => setCurrentStep(2)} />
          ) : (
            <StepTwoProfileInfo onNext={() => setCurrentStep(3)} onPrev={() => setCurrentStep(1)} />
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherProfileSetup;
