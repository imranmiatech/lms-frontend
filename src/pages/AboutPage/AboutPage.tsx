import React from "react";

interface AboutPageProps {
  onStartNow?: () => void;
}

export default function AboutPage({ onStartNow }: AboutPageProps): React.JSX.Element {
  const stats = [
    { value: "10,000+", label: "Active Students" },
    { value: "500+", label: "Expert Teachers" },
    { value: "50", label: "Countries" },
    { value: "100k+", label: "Lessons Completed" },
  ];

  return (
    <div className="w-full  mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12 sm:space-y-16 bg-white mt-[120px]">
      {/* Title Block Header */}
      <div className="text-center space-y-5 max-w-3xl mx-auto">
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
            className="bg-[#f8f9fa] border border-[#f1f3f5] rounded-[24px] p-8 space-y-5 shadow-xs flex flex-col justify-between"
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto pt-12 md:pt-16 pb-12 sm:pb-16">
        {/* Left Column */}
        <div className="space-y-8">
          <h2 className="text-4xl sm:text-[46px] font-extrabold text-[#111827] tracking-tight leading-none">
            Our Story
          </h2>
          {/* Green Card */}
          <div className="bg-[#e6f0eb] border border-[#d6e5df] rounded-[24px] p-8 sm:p-10 min-h-[220px] flex flex-col justify-center space-y-4">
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
          <div className="bg-[#edf2f9] border border-[#d7e3f4] rounded-[24px] p-8 sm:p-10 min-h-[220px] flex flex-col justify-center space-y-4">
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

      {/* Modern Deep Emerald CTA Promo Card Banner */}
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#0c4030] via-[#093e2e] to-[#063325] border border-emerald-950/20 py-20 px-8 sm:px-12 text-center shadow-xl space-y-6 sm:space-y-8">
          
          {/* Seamless Vertical Grid Stripe Accent System */}
          <div className="absolute inset-0 opacity-12 flex justify-between pointer-events-none select-none">
            {Array.from({ length: 18 }).map((_, i) => (
              <div key={i} className="h-full w-px bg-gradient-to-b from-emerald-500/20 via-white to-emerald-500/20" />
            ))}
          </div>

          {/* Random Space dust particles decoration overlay */}
          <div className="absolute inset-0 opacity-40 pointer-events-none select-none overflow-hidden">
            <div className="absolute top-[18%] left-[8%] w-[3px] h-[3px] bg-white rounded-full" />
            <div className="absolute top-[42%] left-[14%] w-1 h-1 bg-white rounded-full opacity-70" />
            <div className="absolute top-[28%] left-[28%] w-[2px] h-[2px] bg-white rounded-full opacity-90" />
            <div className="absolute top-[75%] left-[21%] w-[3px] h-[3px] bg-white rounded-full" />
            <div className="absolute top-[62%] left-[36%] w-1.5 h-1.5 bg-white rounded-full opacity-80" />
            <div className="absolute top-[15%] left-[54%] w-[2px] h-[2px] bg-white rounded-full opacity-60" />
            <div className="absolute top-[48%] left-[68%] w-1 h-1 bg-white rounded-full opacity-85" />
            <div className="absolute top-[82%] left-[48%] w-[2px] h-[2px] bg-white rounded-full opacity-40" />
            <div className="absolute top-[32%] left-[76%] w-1.5 h-1.5 bg-white rounded-full opacity-90" />
            <div className="absolute top-[68%] left-[83%] w-[2px] h-[2px] bg-white rounded-full opacity-50" />
            <div className="absolute top-[12%] left-[88%] w-1.5 h-1.5 bg-white rounded-full opacity-70" />
            <div className="absolute top-[58%] left-[91%] w-[3px] h-[3px] bg-white rounded-full opacity-90" />
          </div>

          {/* Inner Content Block */}
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-[44px] font-extrabold text-white tracking-tight leading-none">
              Start Learning Today
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-lg mx-auto font-medium">
              Join thousands of students learning from expert teachers around the world.
            </p>
          </div>

          {/* Buttons CTA Side by Side */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="cta-start-now-btn"
              onClick={onStartNow}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#ccf347] hover:bg-[#bde838] text-[#0c4030] font-bold text-[15px] rounded-xl tracking-tight shadow-md hover:shadow-emerald-950/20 active:scale-98 transition duration-150 cursor-pointer text-center"
            >
              Start now
            </button>
            <button
              id="cta-become-teacher-btn"
              className="w-full sm:w-auto px-8 py-3.5 border border-white/60 text-white font-bold text-[15px] rounded-xl tracking-tight hover:bg-white/10 active:scale-98 transition duration-150 cursor-pointer text-center"
            >
              Become a teacher
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}