import bannerImg from "@/assets/landingPage/heroSection/bannerimg.png";
import heroBg from "@/assets/landingPage/heroSection/herobg.png";
import { Link } from "react-router-dom";
import { Users, Star, MonitorPlay } from "lucide-react";
import MotionWrapper from "@/components/Shared/MotionWrapper";

export default function HeroSection() {
  return (
    <div
      className="text-white pt-32 lg:pt-40 pb-20 bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 xl:px-0">
        <div className="grid lg:grid-cols-2 items-center gap-16 lg:gap-20">
          {/* LEFT SIDE */}
          <MotionWrapper direction="up" delay={0.1} className="space-y-8">
            <h3 className="text-lg font-medium  text-[#FDFCFC]">Use Them!</h3>
            <h1 className="text-white font-semibold leading-[120%] tracking-[0.768px] text-[40px] md:text-[52px] lg:text-[64px] self-stretch">
              Learn Live From
              <br />
              <span className="relative inline-block text-[#FEFAF5]">
                Real Experts
              </span>
            </h1>
            <p className="text-white/80 text-[17px] leading-relaxed max-w-[460px]">
              Book private lessons or join live group classes from experienced
              teachers worldwide.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/teachers"
                className="bg-[#CCFF00] text-black px-8 py-3.5 rounded-xl font-semibold text-[15px] hover:bg-[#bce600] transition-colors cursor-pointer"
              >
                Find Teacher
              </Link>

              <Link
                to="/signup"
                className="border border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold text-[15px] hover:bg-white/10 transition-colors cursor-pointer"
              >
                Become a teacher
              </Link>
            </div>

            {/* small stats */}
            <div className="flex flex-col gap-6 pt-10">
              {/* Avatars & Users */}
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  <img
                    src="https://i.pravatar.cc/48?img=1"
                    alt="user1"
                    className="w-[48px] h-[48px] rounded-full object-cover"
                  />
                  <img
                    src="https://i.pravatar.cc/48?img=2"
                    alt="user2"
                    className="w-[48px] h-[48px] rounded-full object-cover"
                  />
                  <img
                    src="https://i.pravatar.cc/48?img=3"
                    alt="user3"
                    className="w-[48px] h-[48px] rounded-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-semibold text-2xl leading-tight">
                    20k+
                  </span>
                  <span className="text-white/80 text-[14px] mt-0.5">
                    Satisfied Learners
                  </span>
                </div>
              </div>

              {/* Ratings */}
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="bg-[#174435] w-[28px] h-[28px] rounded flex items-center justify-center"
                    >
                      <Star size={16} fill="#CCFF00" color="#CCFF00" />
                    </div>
                  ))}
                </div>
                <span className="text-[#CCFF00] font-medium text-[15px] ml-1">
                  4.9 (15,008) Excellent
                </span>
              </div>
            </div>
          </MotionWrapper>

          {/* RIGHT SIDE */}
          <div className="relative flex justify-center lg:justify-end mt-16 lg:mt-0">
            <div className="relative inline-block">
              {/* Main Image */}
              <MotionWrapper direction="left" delay={0.2}>
                <img
                  src={bannerImg}
                  alt="Expert Teacher"
                  className="rounded-[40px] w-[500px] lg:w-[540px] xl:w-[600px] h-[500px] lg:h-[580px] object-cover"
                />
              </MotionWrapper>

              {/* Floating Card 1: 100+ Expert Teachers */}
              <MotionWrapper
                direction="up"
                delay={0.4}
                className="absolute top-[10%] -right-4 lg:-right-20 bg-[#29424c]/10 backdrop-blur-xl px-5 py-4 rounded-2xl border border-white/10 flex items-center gap-4 shadow-2xl pr-8 w-max"
              >
                <div className="w-[42px] h-[42px] bg-[#0C211D] rounded-full flex items-center justify-center shrink-0">
                  <Users size={20} className="text-[#CCFF00]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-semibold text-[15px] leading-tight">
                    100+
                  </span>
                  <span className="text-white/80 text-[13px] mt-0.5">
                    Expert Teachers
                  </span>
                </div>
              </MotionWrapper>

              {/* Floating Card 2: 98% Success Rate */}
              <MotionWrapper
                direction="right"
                delay={0.6}
                className="absolute top-[60%] -left-6 lg:-left-24 bg-[#29424c]/10 backdrop-blur-xl px-5 py-4 rounded-2xl border border-white/10 flex items-center gap-4 shadow-2xl pr-8 w-max"
              >
                <div className="w-[42px] h-[42px] bg-[#0C211D] rounded-full flex items-center justify-center shrink-0">
                  <Star size={20} className="text-[#CCFF00]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-semibold text-[15px] leading-tight">
                    98%
                  </span>
                  <span className="text-white/80 text-[13px] mt-0.5">
                    Success Rate
                  </span>
                </div>
              </MotionWrapper>

              {/* Floating Card 3: 12+ Active live class */}
              <MotionWrapper
                direction="up"
                delay={0.8}
                className="absolute bottom-8 right-2 lg:right-[-20px] bg-[#29424c]/10 backdrop-blur-xl px-5 py-4 rounded-2xl border border-white/10 flex items-center gap-4 shadow-2xl pr-8 w-max"
              >
                <div className="w-[42px] h-[42px] bg-[#0C211D] rounded-full flex items-center justify-center shrink-0">
                  <MonitorPlay size={20} className="text-[#CCFF00]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-semibold text-[15px] leading-tight">
                    12+
                  </span>
                  <span className="text-white/80 text-[13px] mt-0.5">
                    Active live class
                  </span>
                </div>
              </MotionWrapper>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
