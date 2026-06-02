import FeaturedTeachers from "@/components/Home/Hero/FeaturedTeachers";
import HowItWorks from "@/components/Home/Hero/HowItWorks";
import LiveLearningFeatures from "@/components/Home/Hero/LiveLearningFeatures";
import TestimonialSection from "@/components/Home/Hero/TestimonialSection";
import HeroSection from "@/components/Home/HeroSection";
import CTASection from "@/components/Home/Hero/CTASection";
import IntroductionVideo from "@/components/Home/Hero/IntroductionVideo";
import UpcomingGroupClasses from "@/components/Home/Hero/UpcomingGroupClasses";

const Home = () => {
  return (
    <div className="bg-[#0C211D]">
      <HeroSection />
      <FeaturedTeachers />
      <HowItWorks />
      <LiveLearningFeatures />
      <IntroductionVideo />
      <UpcomingGroupClasses />
      <TestimonialSection />
      <CTASection />
    </div>
  );
};

export default Home;
