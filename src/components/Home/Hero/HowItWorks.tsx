import img1 from "@/assets/landingPage/howitworks/img1.png";
import img2 from "@/assets/landingPage/howitworks/img2.png";
import searchLogo from "@/assets/landingPage/howitworks/logo/search.png";
import calenderLogo from "@/assets/landingPage/howitworks/logo/calender.png";
import videoLogo from "@/assets/landingPage/howitworks/logo/video.png";
import createProfileLogo from "@/assets/landingPage/howitworks/logo/create_profile.png";
import scheduleLogo from "@/assets/landingPage/howitworks/logo/schedule.png";
import MotionWrapper from "@/components/Shared/MotionWrapper";

const HowItWorks = () => {
  return (
    <section className="bg-transparent text-white py-24 px-6 relative z-10 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <MotionWrapper
          direction="up"
          delay={0.1}
          className="text-center space-y-3 mb-20 lg:mb-28"
        >
          <h2 className="text-[36px] md:text-[42px] font-bold text-white tracking-wide">
            How It Works
          </h2>
          <p className="text-gray-400 text-[15px]">
            Get exclusive early access to Braens before everyone else
          </p>
        </MotionWrapper>

        {/* For Students */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <MotionWrapper
            direction="right"
            delay={0.2}
            className="flex justify-center lg:justify-start"
          >
            <img
              src={img1}
              alt="For Students"
              className="rounded-[32px] w-full max-w-[500px] lg:max-w-full h-auto object-cover shadow-2xl"
            />
          </MotionWrapper>

          {/* Content */}
          <div className="space-y-10 lg:pl-10">
            <MotionWrapper direction="up" delay={0.3} className="space-y-3">
              <h3 className="text-[26px] font-semibold text-white">
                For Students
              </h3>
              <p className="text-gray-400 text-[15px]">
                Browse expert teachers by subject and availability
              </p>
            </MotionWrapper>

            <div className="space-y-8">
              {/* Feature 1 */}
              <MotionWrapper
                direction="up"
                delay={0.4}
                className="flex items-start gap-5"
              >
                <img
                  src={searchLogo}
                  alt="Find a Teacher"
                  className="w-[52px] h-[52px] shrink-0 object-contain"
                />
                <div className="space-y-1 mt-0.5">
                  <h4 className="text-[19px] font-semibold text-white">
                    Find a Teacher
                  </h4>
                  <p className="text-gray-400 text-[14px]">
                    Show your talent, start your journey, earn money.
                  </p>
                </div>
              </MotionWrapper>

              {/* Feature 2 */}
              <MotionWrapper
                direction="up"
                delay={0.5}
                className="flex items-start gap-5"
              >
                <img
                  src={calenderLogo}
                  alt="Book a Lesson"
                  className="w-[52px] h-[52px] shrink-0 object-contain"
                />
                <div className="space-y-1 mt-0.5">
                  <h4 className="text-[19px] font-semibold text-white">
                    Book a Lesson
                  </h4>
                  <p className="text-gray-400 text-[14px]">
                    Choose a time that works for your schedule
                  </p>
                </div>
              </MotionWrapper>

              {/* Feature 3 */}
              <MotionWrapper
                direction="up"
                delay={0.6}
                className="flex items-start gap-5"
              >
                <img
                  src={videoLogo}
                  alt="Join Live Session"
                  className="w-[52px] h-[52px] shrink-0 object-contain"
                />
                <div className="space-y-1 mt-0.5">
                  <h4 className="text-[19px] font-semibold text-white">
                    Join Live Session
                  </h4>
                  <p className="text-gray-400 text-[14px]">
                    Learn interactively via video call
                  </p>
                </div>
              </MotionWrapper>
            </div>
          </div>
        </div>

        {/* For Teachers */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mt-32 lg:mt-40">
          {/* Content */}
          <div className="space-y-10 lg:pr-10 order-2 lg:order-1">
            <MotionWrapper direction="up" delay={0.2} className="space-y-3">
              <h3 className="text-[26px] font-semibold text-white">
                For Teachers
              </h3>
              <p className="text-gray-400 text-[15px]">
                Show your talent, start your journey, earn money.
              </p>
            </MotionWrapper>

            <div className="space-y-8">
              {/* Feature 1 */}
              <MotionWrapper
                direction="up"
                delay={0.3}
                className="flex items-start gap-5"
              >
                <img
                  src={createProfileLogo}
                  alt="Create Profile"
                  className="w-[52px] h-[52px] shrink-0 object-contain"
                />
                <div className="space-y-1 mt-0.5">
                  <h4 className="text-[19px] font-semibold text-white">
                    Create Profile
                  </h4>
                  <p className="text-gray-400 text-[14px]">
                    Showcase your expertise and teaching style
                  </p>
                </div>
              </MotionWrapper>

              {/* Feature 2 */}
              <MotionWrapper
                direction="up"
                delay={0.4}
                className="flex items-start gap-5"
              >
                <img
                  src={scheduleLogo}
                  alt="Set Schedule"
                  className="w-[52px] h-[52px] shrink-0 object-contain"
                />
                <div className="space-y-1 mt-0.5">
                  <h4 className="text-[19px] font-semibold text-white">
                    Set Schedule
                  </h4>
                  <p className="text-gray-400 text-[14px]">
                    Control your availability and pricing
                  </p>
                </div>
              </MotionWrapper>

              {/* Feature 3 */}
              <MotionWrapper
                direction="up"
                delay={0.5}
                className="flex items-start gap-5"
              >
                <img
                  src={videoLogo}
                  alt="Earn Teaching Online"
                  className="w-[52px] h-[52px] shrink-0 object-contain"
                />
                <div className="space-y-1 mt-0.5">
                  <h4 className="text-[19px] font-semibold text-white">
                    Earn Teaching Online
                  </h4>
                  <p className="text-gray-400 text-[14px]">
                    Get paid securely for every lesson
                  </p>
                </div>
              </MotionWrapper>
            </div>
          </div>

          {/* Image */}
          <MotionWrapper
            direction="left"
            delay={0.4}
            className="flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <img
              src={img2}
              alt="For Teachers"
              className="rounded-[32px] w-full max-w-[500px] lg:max-w-full h-auto object-cover shadow-2xl"
            />
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
