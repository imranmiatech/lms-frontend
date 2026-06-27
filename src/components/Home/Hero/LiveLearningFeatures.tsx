import privateLession from "@/assets/daanklerk/photo/privateLession.svg";
import groupClass from "@/assets/daanklerk/photo/groupClass.svg";
import calander from "@/assets/daanklerk/photo/calander.png";
import flexibleScheduleBackground from "@/assets/daanklerk/photo/calenderbacground.jpg";
import qualityVerification from "@/assets/daanklerk/photo/qualityVerification.svg";
import smater1 from "@/assets/daanklerk/photo/smater1.png";
import smater2 from "@/assets/daanklerk/photo/smatter2.svg";
import smater3 from "@/assets/daanklerk/photo/smatter3.svg";
import MotionWrapper from "@/components/Shared/MotionWrapper";

export default function LiveLearningFeatures() {
  return (
    <div className="bg-white px-6 py-20 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <MotionWrapper direction="up" delay={0.1} className="text-center mb-16">
          <h2 className="text-[#121417] text-[48px] font-medium leading-[130%] tracking-tight leading-tight">
            Live Learning Features
          </h2>
          <p className="text-gray-500 text-[16px]">
            Get started in four simple steps
          </p>
        </MotionWrapper>

        {/* Features Layout - Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Block (Takes 2 columns) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Top Row of Left Block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
              {/* Private Lessons */}
              <MotionWrapper
                direction="up"
                delay={0.2}
                className="bg-[#EAF0EB] rounded-[32px] p-8 pb-4 flex flex-col justify-between shadow-sm overflow-hidden min-h-[380px]"
              >
                <div>
                  <h3 className="text-[24px] font-semibold text-[#0B2117] leading-tight mb-2">
                    Private Lessons
                  </h3>
                  <p className="text-[#6D7772] text-[15px] mb-8">
                    One-on-one personalized instruction
                  </p>
                </div>
                <div className="mt-auto rounded-[20px] overflow-hidden">
                  <img
                    src={privateLession}
                    alt="Private Lesson"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </MotionWrapper>

              {/* Group Classes */}
              <MotionWrapper
                direction="up"
                delay={0.3}
                className="bg-[#EAF0EB] rounded-[32px] p-8 flex flex-col justify-between shadow-sm overflow-hidden min-h-[380px]"
              >
                <div>
                  <h3 className="text-[24px] font-semibold text-[#0B2117] leading-tight mb-2">
                    Group Classes
                  </h3>
                  <p className="text-[#6D7772] text-[15px] mb-8">
                    Learn together in small cohorts
                  </p>
                </div>
                <div className="flex-1 flex items-center justify-center -mt-6">
                  <img
                    src={groupClass}
                    alt="Group Class"
                    className="w-full h-auto object-contain scale-[1.1]"
                  />
                </div>
              </MotionWrapper>
            </div>

            {/* Bottom Row of Left Block - Smarter Education */}
            <MotionWrapper
              direction="up"
              delay={0.4}
              className="bg-[#DEE9E0] rounded-[32px] p-8 lg:p-10 shadow-sm flex flex-col md:flex-row items-center justify-between overflow-hidden relative h-[320px]"
            >
              <div className="w-full md:w-1/2 relative z-10 flex flex-col h-full justify-center">
                <h3 className="text-[26px] lg:text-[28px] font-semibold text-[#0B2117] leading-tight mb-3 lg:max-w-xs">
                  Smarter Education With Messaging
                </h3>
                <p className="text-[#6D7772] text-[15px] mb-8 lg:max-w-sm">
                  Get in contact with your teacher easily
                </p>

                <div className="flex flex-wrap gap-4 mt-auto">
                  <button className="bg-[#0B2117] hover:bg-[#0A261D] transition-colors text-white px-6 py-3 rounded-[12px] font-medium text-sm cursor-pointer">
                    Start Learning
                  </button>
                  <button className="border border-[#0B2117] hover:bg-[#061A14]/5 transition-colors text-[#0B2117] px-6 py-3 rounded-[12px] font-medium text-sm cursor-pointer">
                    Course Plans
                  </button>
                </div>
              </div>

              {/* Images collage */}
              <div className="w-full md:w-1/2 flex justify-end items-center absolute right-0 top-0 bottom-0 h-full">
                <div className="flex items-center justify-end -space-x-12 w-full pr-2 h-full pt-8">
                  <img
                    src={smater1}
                    alt="student 1"
                    className="w-[150px] md:w-[170px] h-auto object-contain transform -rotate-[12deg] translate-y-6 z-10 drop-shadow-xl"
                  />
                  <img
                    src={smater2}
                    alt="student 2"
                    className="w-[150px] md:w-[170px] h-auto object-contain transform -translate-y-4 z-20 drop-shadow-xl"
                  />
                  <img
                    src={smater3}
                    alt="student 3"
                    className="w-[150px] md:w-[170px] h-auto object-contain transform rotate-[12deg] translate-y-12 z-30 drop-shadow-xl"
                  />
                </div>
              </div>
            </MotionWrapper>
          </div>

          {/* Right Block (Takes 1 column) */}
          <div className="flex flex-col gap-6">
            {/* Flexible Scheduling (Tall Card) */}
            <MotionWrapper
              direction="left"
              delay={0.5}
              className="bg-[#EAF0EB] rounded-[32px] relative flex flex-col shadow-sm overflow-hidden flex-1 min-h-[480px]"
            >
              {/* Full Blurry Background Image */}
              <img
                src={flexibleScheduleBackground}
                alt="Background Wave"
                className="absolute inset-0 w-full h-full object-cover blur-[2px] opacity-90 scale-105"
              />

              {/* Gradient Overlay: Deep at top, light/transparent at bottom */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#EAF0EB] via-[#EAF0EB]/70 to-[#EAF0EB]/5"></div>

              <div className="relative z-10 p-8 pb-0 flex flex-col h-full">
                <div>
                  <h3 className="text-[24px] font-semibold text-[#0B2117] leading-tight mb-2">
                    Flexible Scheduling
                  </h3>
                  <p className="text-[#6D7772] text-[15px] mb-8">
                    Book lessons at your convenience
                  </p>
                </div>
                <div className="mt-auto flex justify-center pb-8 px-2 relative">
                  <img
                    src={calander}
                    alt="Schedule"
                    className="w-full h-auto object-contain relative z-10 drop-shadow-xl"
                  />
                </div>
              </div>
            </MotionWrapper>

            {/* Quality Verified (Short Card) */}
            <MotionWrapper
              direction="left"
              delay={0.6}
              className="bg-[#EAF0EB] rounded-[32px] p-8 shadow-sm relative overflow-hidden flex flex-col justify-between h-[220px]"
            >
              <div className="relative z-10">
                <h3 className="text-[24px] font-semibold text-[#0B2117] leading-tight mb-2">
                  Quality Verified
                </h3>
                <p className="text-[#6D7772] text-[14px] leading-relaxed max-w-[90%]">
                  Teachers are selected based on their knowledge and skills.
                </p>
              </div>

              <div className="absolute bottom-6 right-6 z-10">
                <img
                  src={qualityVerification}
                  alt="Certified Badge"
                  className="w-[160px] h-auto object-contain drop-shadow-md"
                />
              </div>
            </MotionWrapper>
          </div>
        </div>
      </div>
    </div>
  );
}
