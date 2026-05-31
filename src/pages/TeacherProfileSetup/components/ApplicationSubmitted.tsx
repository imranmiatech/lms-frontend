import { BadgeCheck } from "lucide-react";

interface ApplicationSubmittedProps {
  onNext: () => void;
}

const ApplicationSubmitted = ({ onNext }: ApplicationSubmittedProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 sm:py-16 px-4 bg-white rounded-[16px] shadow-[0px_2px_4px_rgba(0,0,0,0.02)] border border-[#F3F4F6] max-w-[700px] mx-auto text-center mt-8">
      {/* Icon */}
      <div className="mb-6">
        <BadgeCheck 
          size={72} 
          fill="#0B2117" 
          stroke="white" 
          strokeWidth={1.5} 
          className="mx-auto"
        />
      </div>

      <h1 className="text-[24px] sm:text-[28px] font-semibold text-[#111111] mb-6 leading-[1.3]">
        Application Submitted<br />Successfully
      </h1>

      <p className="text-[15px] sm:text-[16px] text-[#4B5563] leading-[1.6] max-w-[480px] mb-6 mx-auto">
        Thank you, John!<br />
        Your teacher application has been received and is currently under review. Our team reviews each application to ensure everything's okay
      </p>

      <p className="text-[15px] sm:text-[16px] text-[#4B5563] leading-[1.6] max-w-[480px] mb-10 mx-auto">
        Most applications are reviewed within 24–48 hours. You'll receive an email as soon as your application is approved.
      </p>

      <button 
        onClick={onNext}
        className="bg-[#0B2117] hover:bg-[#0A1A12] text-white px-8 py-3.5 rounded-[8px] font-medium text-[15px] transition-colors w-full max-w-[320px] cursor-pointer"
      >
        Check your email
      </button>
    </div>
  );
};

export default ApplicationSubmitted;
