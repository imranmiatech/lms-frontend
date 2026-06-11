import { Link } from "react-router-dom";

export default function StartLearningCTA() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#0c4030] via-[#093e2e] to-[#063325] border border-emerald-950/20 py-20 px-8 sm:px-12 text-center shadow-xl space-y-6 sm:space-y-8">
        {/* Seamless Vertical Grid Stripe Accent System */}
        <div className="absolute inset-0 opacity-12 flex justify-between pointer-events-none select-none">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="h-full w-px bg-gradient-to-b from-emerald-500/20 via-white to-emerald-500/20"
            />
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
        <div className="relative z-10 max-w-2xl mx-auto space-y-4 ">
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-extrabold text-white tracking-tight leading-none">
            Start Learning Today
          </h2>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-lg mx-auto font-medium">
            Join thousands of students learning from expert teachers around the
            world.
          </p>
        </div>

        {/* Buttons CTA Side by Side */}
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/login">
            <button
              id="cta-start-now-btn"
              //   onClick={onStartNow}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#ccf347] hover:bg-[#bde838] text-[#0c4030] font-bold text-[15px] rounded-xl tracking-tight shadow-md hover:shadow-emerald-950/20 active:scale-98 transition duration-150 cursor-pointer text-center"
            >
              Start now
            </button>
          </Link>

          <Link to="/signup">
            <button
              id="cta-become-teacher-btn"
              className="w-full sm:w-auto px-8 py-3.5 border border-white/60 text-white font-bold text-[15px] rounded-xl tracking-tight hover:bg-white/10 active:scale-98 transition duration-150 cursor-pointer text-center"
            >
              Become a teacher
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
