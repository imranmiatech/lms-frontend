import { Link } from "react-router-dom";
import ctaBg from "@/assets/landingPage/cta/ctabg.jpg";
import backgroundOverlay from "@/assets/landingPage/cta/Background.png";
import MotionWrapper from "@/components/Shared/MotionWrapper";

const CTASection = () => {
  return (
    <section className="pb-24 pt-10 bg-[#F2F2F2]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 xl:px-0">
        <MotionWrapper direction="up" delay={0.1} className="w-full">
          <div 
            className="rounded-[32px] overflow-hidden bg-cover bg-center bg-no-repeat relative flex flex-col items-center justify-center text-center py-24 px-6"
            style={{ backgroundImage: `url(${ctaBg})` }}
          >
            {/* Dark overlay to darken ctaBg so the secondary background is more visible */}
            <div className="absolute inset-0 bg-[#0C211D]/70 pointer-events-none z-0"></div>

            {/* Secondary background layer placed over ctabg */}
            <img 
              src={backgroundOverlay} 
              alt="Background Overlay" 
              className="absolute inset-0 w-full h-full object-cover pointer-events-none z-[1]" 
            />

            {/* Subtle overlay for text contrast */}
            <div className="absolute inset-0 bg-black/10 pointer-events-none z-[2]"></div>

            <div className="relative z-10 max-w-[640px] mx-auto flex flex-col items-center">
              <h2 className="text-white text-4xl md:text-[42px] font-semibold mb-5 tracking-tight">
                Start Learning Today
              </h2>
              {/* <p className="text-white/90 text-[16px] leading-relaxed mb-10 max-w-[480px]">
                Join thousands of students learning from expert teachers around the world.
              </p> */}
              <p className="text-white/90 text-[16px] leading-relaxed mb-10 max-w-[480px]">
                Join now and get smarter with the help and impact of experts.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
                <Link
                  to="/signup"
                  className="bg-[#CBFF54] hover:bg-[#bce600] text-[#0E3128] font-medium text-base px-10 py-3.5 rounded-[8px] transition-colors w-full sm:w-auto"
                >
                  Start now
                </Link>
                <Link
                  to="/signup"
                  className="bg-transparent border border-white hover:bg-white/10 text-white font-medium text-[15px] px-10 py-3.5 rounded-[8px] transition-colors w-full sm:w-auto"
                >
                  Become a teacher
                </Link>
              </div>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
};

export default CTASection;
