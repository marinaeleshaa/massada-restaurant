import SectionDivider from "@/components/ui/section-divider/SectionDivider";
import ExploreOurMenuSection from "./ExploreOurMenuSection";
import HeroSection from "./HeroSection";
import OurSelectionSection from "./OurSelectionSection";
import NewAtMassadaSection from "./NewAtMassadaSection";
import MoreToEnjoySection from "./MoreToEnjoySection";
import CtaSection from "./CtaSection";

const HomeMainPage = () => {
  return (
    <div className="PageLayout">
      <div className="w-full">
      <HeroSection />
      <SectionDivider direction="down" intent="neutral" />
      </div>
      <ExploreOurMenuSection />
      <NewAtMassadaSection />
      <MoreToEnjoySection />
      <OurSelectionSection />
      <CtaSection />
    </div>
  );
};

export default HomeMainPage;
