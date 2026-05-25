import heroImage from "@/assets/photo/music.png";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <div className="bg-[#061A14] text-white">
      <div className="max-w-[1200px] mx-auto px-4 md:px-10 xl:px-0 py-16">
        <div className="grid lg:grid-cols-2 items-center gap-12">
          {/* LEFT SIDE */}
          <div className="space-y-6 mt-10 lg:mt-32">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Learn Live Form <br /> Real Expert
            </h1>

            <p className="text-white/80 text-lg max-w-md">
              Safe, fast, and reliable deliveries—our platform connects you with
              the fastest routes and top-tier couriers.
            </p>

            <div className="flex gap-4">
              <Link
                to="/signup"
                className="bg-[#A3FF12] text-black px-6 py-3 rounded-md font-semibold hover:opacity-90 transition"
              >
                Get Started
              </Link>

              <button className="border border-white/40 px-6 py-3 rounded-md hover:bg-white/10 transition">
                Become a Courier
              </button>
            </div>

            {/* small stats */}
            <div className="flex items-center gap-6 pt-4 text-sm text-white/70">
              <div className="flex items-center gap-3">
                {/* Avatar Stack */}
                <div className="flex -space-x-3">
                  <img
                    src="https://i.pravatar.cc/40?img=1"
                    alt="user1"
                    className="w-8 h-8 rounded-full border-2 border-[#061A14]"
                  />
                  <img
                    src="https://i.pravatar.cc/40?img=2"
                    alt="user2"
                    className="w-8 h-8 rounded-full border-2 border-[#061A14]"
                  />
                  <img
                    src="https://i.pravatar.cc/40?img=3"
                    alt="user3"
                    className="w-8 h-8 rounded-full border-2 border-[#061A14]"
                  />
                </div>

                {/* Text */}
                <span className="text-white/70 text-sm">20k+ Users</span>
              </div>
              <div>⭐ 4.9 Rating</div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative flex justify-center">
            {/* Main Image */}
            <img
              src={heroImage}
              alt="hero"
              className="rounded-2xl w-[420px] object-cover"
            />

            {/* Floating Card 1 */}
            <div className="absolute top-6 right-0 bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/20 flex items-center gap-3">
              <div className="w-3 h-3 bg-[#A3FF12] rounded-full" />
              <div className="text-xs">
                <p className="font-semibold">100+ Expert Couriers</p>
              </div>
            </div>

            {/* Floating Card 2 */}
            <div className="absolute bottom-10 left-0 bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/20">
              <p className="text-xs font-semibold">98% Success Rate</p>
            </div>

            {/* Floating Card 3 */}
            <div className="absolute bottom-0 right-6 bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/20">
              <p className="text-xs font-semibold">12+ Active Deliveries</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
