import FeaturedTeachers from "@/components/Home/Hero/FeaturedTeachers";
import HowItWorks from "@/components/Home/Hero/HowItWorks";
import LiveLearningFeatures from "@/components/Home/Hero/LiveLearningFeatures";
import TestimonialSection from "@/components/Home/Hero/TestimonialSection";
import HeroSection from "@/components/Home/HeroSection";
import CTASection from "@/components/Home/Hero/CTASection";
import IntroductionVideo from "@/components/Home/Hero/IntroductionVideo";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <FeaturedTeachers />
      <HowItWorks />
      <LiveLearningFeatures />
      <IntroductionVideo />
      <TestimonialSection />
      <CTASection />
    </div>
  );
};

export default Home;
