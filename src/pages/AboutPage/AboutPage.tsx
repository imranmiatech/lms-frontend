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
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12 sm:space-y-16 bg-[#F5F9FA]">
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


      <div className="max-w-6xl mx-auto pt-12 md:pt-16">
        <div className="flex flex-col md:flex-row md:items-start lg:items-end gap-6 md:gap-10 lg:gap-20 xl:gap-[281px]">
          <h2 className="w-full md:w-auto text-3xl sm:text-4xl md:text-[46px] font-extrabold text-[#111827] tracking-tight leading-tight text-nowrap">
            Our Story
          </h2>

          <p className="w-full md:max-w-2xl text-sm sm:text-base text-[#4b5563] leading-relaxed font-medium whitespace-pre-line">
          {`Braens stands for openness, quality, connection, and listening to the people who use our platform. We want to create an environment where both students and teachers feel respected, supported, and valued.

We believe everyone deserves a chance to teach and learn. Not every teacher needs to be world-class or famous to make an impact. Sometimes the most valuable lessons come from people who are simply one step ahead and willing to share their knowledge honestly.

By welcoming different experience levels and price ranges, we make learning more approachable and inclusive for everyone.`}
          </p>
        </div>
      </div>

      {/* Our Story & Values Asymmetric Bento Block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto  pb-12 sm:pb-16 ">
        {/* Left Column */}
        <div className="space-y-8">
          
          {/* Green Card */}
          <div className="bg-[#E4F0EA] border border-[#E4F0EA] rounded-[16px] p-8 sm:p-10 min-h-[220px] flex flex-col justify-center space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
              Our Mission & Values
            </h3>
            <p className="text-sm sm:text-[14.5px] text-[#374151] leading-relaxed font-semibold">
              Braens started with a simple idea: creating something meaningful. What began as a personal dream to build something of my own slowly grew into a platform with a bigger purpose — making learning more accessible, personal, and inspiring for everyone.We believe that everyone has something valuable to share. Whether you are an experienced professional or simply someone with useful skills and real-life experience, there is always someone who can learn from you. Braens exists to create opportunities for both teachers and students to grow together.Our goal is to build a platform , where people feel supported, heard, and motivated to develop themselves.
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8 flex flex-col justify-between md:pt-3">
          {/* Blue Card */}
          <div className="bg-[#E9F0FC] border border-[#E9F0FC] rounded-[24px] p-8 sm:p-10 min-h-[220px] flex flex-col justify-center space-y-4 mt-[90px]">
            <h3 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
              Student-Centered
            </h3>
            <p className="text-sm sm:text-[14.5px] text-[#374151] leading-relaxed font-semibold">
              At Braens, we believe live interaction creates a deeper impact than traditional online learning. Real conversations, direct feedback, and personal guidance make learning more engaging, effective, and motivating.  That is why we focus on making live learning both accessible and affordable. Through Braens, students can connect directly with teachers from different backgrounds and skill levels in a way that feels personal and human.  We aim to create a platform where communication, ,growing together, connection, and genuine interaction are at the center of the learning experience.
            </p>
          </div>
        </div>
      </div>
      <StartLearningCTA/>
    </div>
  );
}
