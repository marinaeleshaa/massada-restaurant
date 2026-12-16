import SectionDivider from "@/components/ui/section-divider/SectionDivider";
import ExploreOurMenuSection from "./ExploreOurMenuSection";
import HeroSection from "./HeroSection";
import OurSelectionSection from "./OurSelectionSection";
import NewAtMassadaSection from "./NewAtMassadaSection";

const HomeMainPage = () => {
  return (
    <div className="PageLayout">
      <div className="w-full">
      <HeroSection />
      <SectionDivider direction="down" intent="neutral" />
      </div>
      <ExploreOurMenuSection />
      <NewAtMassadaSection />
      <div className="w-full h-[50vh] "></div>
      <OurSelectionSection />
    </div>
  );
};

export default HomeMainPage;
