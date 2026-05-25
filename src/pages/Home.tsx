import FeaturedTeachers from "@/components/Home/Hero/FeaturedTeachers";
import HowItWorks from "@/components/Home/Hero/HowItWorks";
import LiveLearningFeatures from "@/components/Home/Hero/LiveLearningFeatures";
import TestimonialSection from "@/components/Home/Hero/TestimonialSection";
import HeroSection from "@/components/Home/HeroSection";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <FeaturedTeachers />
      <HowItWorks />
      <LiveLearningFeatures />
      <TestimonialSection />
    </div>
  );
};

export default Home;
