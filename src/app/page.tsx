import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { ConceptsSection } from "@/components/home/ConceptsSection";
import { WorkflowSection } from "@/components/home/WorkflowSection";
import { WhyUsSection } from "@/components/home/WhyUsSection";
import { InsightsPreviewSection } from "@/components/home/InsightsPreviewSection";
import { CtaSection } from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <CapabilitiesSection />
      <ConceptsSection />
      <WorkflowSection />
      <WhyUsSection />
      <InsightsPreviewSection />
      <CtaSection />
    </>
  );
}
