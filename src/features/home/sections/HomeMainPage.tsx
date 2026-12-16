import SectionDivider from "@/components/ui/section-divider/SectionDivider";
import ExploreOurMenuSection from "./ExploreOurMenuSection";
import HeroSection from "./HeroSection";
import OurSelectionSection from "./OurSelectionSection";

const HomeMainPage = () => {
  return (
    <div className="PageLayout">
      <div className="w-full">
      <HeroSection />
      <SectionDivider direction="down" intent="neutral" />
      </div>
      <ExploreOurMenuSection />
      <OurSelectionSection />
    </div>
  );
};

export default HomeMainPage;
