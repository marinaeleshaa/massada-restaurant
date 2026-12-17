import SectionDivider from "@/components/ui/section-divider/SectionDivider";
import React from "react";

const Footer = () => {
  return (
    <div className="w-full h-[30vh]">
      <SectionDivider direction="up" intent="neutral" />
      <div className="bg-espresso h-full">Footer</div>
    </div>
  );
};

export default Footer;
