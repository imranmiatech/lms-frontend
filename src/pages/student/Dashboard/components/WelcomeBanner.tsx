import greetingBg from "@/assets/StudentDashboard/greetingBg_student.jpg";

interface WelcomeBannerProps {
  name: string;
  message?: string;
}

export default function WelcomeBanner({ name, message }: WelcomeBannerProps) {
  return (
    <div
      className="relative w-full h-[140px] rounded-2xl overflow-hidden mb-6 shadow-sm flex flex-col justify-center px-6 sm:px-8"
      style={{
        backgroundImage: `url(${greetingBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark overlay to ensure text is readable over the background image */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Content */}
      <div className="relative z-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-1.5 tracking-tight">
          Welcome back, {name}!
        </h2>
        <p className="text-white/80 text-[15px]">
          {message || "Ready to continue your learning journey?"}
        </p>
      </div>
    </div>
  );
}
