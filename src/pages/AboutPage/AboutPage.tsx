import StartLearningCTA from "@/components/Home/StartLearningCTA";
import React from "react";


export default function AboutPage(): React.JSX.Element {
  const stats = [
    { value: "10,000+", label: "Active Students" },
    { value: "500+", label: "Expert Teachers" },
    { value: "50", label: "Countries" },
    { value: "100k+", label: "Lessons Completed" },
  ];

  return (
    <div className="w-full  mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12 sm:space-y-16 bg-[#F5F9FA]">
      {/* Title Block Header */}
      <div className="text-center space-y-5 max-w-3xl mx-auto mt-[112px]">
        <h1 className="text-3xl sm:text-4xl md:text-[46px] font-extrabold text-[#111827] tracking-tight leading-[1.12]">
          Connecting Learners with Expert Teachers Worldwide
        </h1>
        <p className="text-sm sm:text-base text-[#4b5563] leading-relaxed max-w-2xl mx-auto font-medium">
          We're on a mission to make quality education accessible to everyone,
          everywhere, through the power of live, interactive learning.
        </p>
      </div>

      {/* Stats Bento/Grid blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-[#F5F5F2] border border-[#E2E5E9] rounded-[20px] p-8 space-y-5 shadow-xs flex flex-col justify-between"
          >
            <div className="text-3xl sm:text-[38px] font-black text-[#0f4d3a] tracking-tight leading-none">
              {stat.value}
            </div>
            <div className="text-sm sm:text-[14.5px] font-semibold text-[#4b5563] tracking-tight">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Our Story & Values Asymmetric Bento Block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto pt-12 md:pt-16 pb-12 sm:pb-16 ">
        {/* Left Column */}
        <div className="space-y-8">
          <h2 className="text-4xl sm:text-[46px] font-extrabold text-[#111827] tracking-tight leading-none">
            Our Story
          </h2>
          {/* Green Card */}
          <div className="bg-[#E4F0EA] border border-[#E4F0EA] rounded-[16px] p-8 sm:p-10 min-h-[220px] flex flex-col justify-center space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
              Our Mission & Values
            </h3>
            <p className="text-sm sm:text-[14.5px] text-[#374151] leading-relaxed font-semibold">
              To democratize access to quality education by connecting passionate
              learners with expert teachers through live, interactive sessions that
              inspire growth and transformation.
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8 flex flex-col justify-between md:pt-3">
          <p className="text-sm sm:text-[15px] text-[#4b5563] leading-relaxed max-w-md font-semibold font-sans">
            We carefully vet every teacher on our platform to ensure they have both the
            expertise and teaching ability to help students succeed. Quality is never
            negotiable.
          </p>
          {/* Blue Card */}
          <div className="bg-[#E9F0FC] border border-[#E9F0FC] rounded-[24px] p-8 sm:p-10 min-h-[220px] flex flex-col justify-center space-y-4 mt-[90px]">
            <h3 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
              Student-Centered
            </h3>
            <p className="text-sm sm:text-[14.5px] text-[#374151] leading-relaxed font-semibold">
              Every decision we make starts with asking: "How does this benefit our
              learners?" We're committed to creating the best possible learning
              experience for students around the world.
            </p>
          </div>
        </div>
      </div>
      <StartLearningCTA/>
    </div>
  );
}