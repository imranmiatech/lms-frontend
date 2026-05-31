import clientImg from "@/assets/landingPage/testimonial/client.jpg";
import { Star } from "lucide-react";
import MotionWrapper from "@/components/Shared/MotionWrapper";

const testimonials = [
  {
    id: 1,
    name: "Michael Lee",
    role: "Founder, BrandLift",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
    review:
      "Again a very valuable meeting, we are currently in validation stages of two new concepts and she was Again a very valuable meeting, we are currently in validation stages of two new concepts and she was",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Students of WA University",
    image: clientImg,
    featured: true,
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Product Manager",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop",
    review:
      "To-the-point, actionable in his advice and extremely friendly. A blinder of a session! I will definitely come back again. we are currently in validation stages of two new concepts and she was",
  },
];

const QuoteIcon = () => (
  <svg
    width="28"
    height="24"
    viewBox="0 0 28 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.747 23.364C5.234 23.364 3.126 22.428 1.423 20.556C-0.28 18.684 -1.132 16.296 -1.132 13.392C-1.132 10.488 0.05 7.644 2.414 4.86C4.778 2.076 7.822 -0.276 11.546 -1.2L12.926 2.04C10.166 3.672 8.082 5.58 6.674 7.764C5.266 9.948 4.562 12.18 4.562 14.46V15.144C5.594 13.632 7.154 12.876 9.242 12.876C11.45 12.876 13.242 13.68 14.618 15.288C15.994 16.896 16.682 18.84 16.682 21.12C16.682 23.496 16.038 25.392 14.75 26.808C13.462 28.224 11.758 28.932 9.638 28.932V23.364H7.747ZM24.635 23.364C22.122 23.364 20.014 22.428 18.311 20.556C16.608 18.684 15.756 16.296 15.756 13.392C15.756 10.488 16.938 7.644 19.302 4.86C21.666 2.076 24.71 0.276 28.434 -1.2L29.814 2.04C27.054 3.672 24.97 5.58 23.562 7.764C22.154 9.948 21.45 12.18 21.45 14.46V15.144C22.482 13.632 24.042 12.876 26.13 12.876C28.338 12.876 30.13 13.68 31.506 15.288C32.882 16.896 33.57 18.84 33.57 21.12C33.57 23.496 32.926 25.392 31.638 26.808C30.35 28.224 28.646 28.932 26.526 28.932V23.364H24.635Z"
      fill="#58697F"
    />
  </svg>
);

const TestimonialSection = () => {
  return (
    <section className="bg-white py-24 px-6 relative z-10 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        {/* Heading */}
        <MotionWrapper direction="up" delay={0.1} className="text-center mb-16 lg:mb-20">
          <h2 className="text-[36px] md:text-[42px] font-bold text-[#061A14] tracking-wide">
            Client Success Stories
          </h2>
          <p className="text-gray-500 mt-3 text-[16px]">
            Hear from those who’ve experienced our craft firsthand
          </p>
        </MotionWrapper>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Left Card */}
          <MotionWrapper direction="up" delay={0.2} className="bg-[#F0F2F2] rounded-[32px] p-8 lg:p-9 flex flex-col justify-between h-[350px] shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
            <div>
              <div className="mb-4">
                <QuoteIcon />
              </div>

              <p className="text-[#3B4149] text-[14px] leading-relaxed line-clamp-4">
                {testimonials[0].review}
              </p>

              <div className="flex gap-1 mt-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="w-[18px] h-[18px] text-[#ED8A37] fill-[#ED8A37]"
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 mt-auto">
              <img
                src={testimonials[0].image}
                alt={testimonials[0].name}
                className="w-[52px] h-[52px] rounded-full object-cover"
              />
              <div className="flex flex-col">
                <h4 className="font-semibold text-[18px] text-black leading-tight">
                  {testimonials[0].name}
                </h4>
                <p className="text-[13px] text-gray-500 mt-0.5">
                  {testimonials[0].role}
                </p>
              </div>
            </div>
          </MotionWrapper>

          {/* Center Featured Card */}
          <MotionWrapper direction="up" delay={0.4} className="relative rounded-[32px] overflow-hidden shadow-xl h-[400px] flex group">
            <img
              src={testimonials[1].image}
              alt={testimonials[1].name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#01141E]/90 via-[#01141E]/20 to-transparent"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col justify-end p-8 lg:p-10 w-full">
              <h3 className="text-[22px] font-semibold text-white leading-tight">
                {testimonials[1].name}
              </h3>
              <p className="text-[14px] text-gray-300 mt-1">
                {testimonials[1].role}
              </p>
            </div>
          </MotionWrapper>

          {/* Right Card */}
          <MotionWrapper direction="up" delay={0.6} className="bg-[#F0F2F2] rounded-[32px] p-8 lg:p-9 flex flex-col justify-between h-[350px] shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
            <div>
              <div className="mb-4">
                <QuoteIcon />
              </div>

              <p className="text-[#3B4149] text-[14px] leading-relaxed line-clamp-4">
                {testimonials[2].review}
              </p>

              <div className="flex gap-1 mt-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="w-[18px] h-[18px] text-[#ED8A37] fill-[#ED8A37]"
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 mt-auto">
              <img
                src={testimonials[2].image}
                alt={testimonials[2].name}
                className="w-[52px] h-[52px] rounded-full object-cover"
              />
              <div className="flex flex-col">
                <h4 className="font-semibold text-[18px] text-black leading-tight">
                  {testimonials[2].name}
                </h4>
                <p className="text-[13px] text-gray-500 mt-0.5">
                  {testimonials[2].role}
                </p>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
