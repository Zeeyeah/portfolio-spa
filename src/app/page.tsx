"use client";

import HeroSection from "@/components/HeroSection";
import ProjectSection from "@/components/ProjectsSection";
import LabSection from "@/components/Lab";
import Awards from "@/components/Awards";
import PricingTeaser from "@/components/PricingTeaser";
import AboutFooter from "@/components/Footer";
import { Marquee } from "@/components/ui/Marquee";

const marqueeWords = ["Creative Dev", "Motion", "WebGL", "Interaction", "Three.js", "Shaders"];

export default function Page() {
  return (
    <div className="page">
      {/* min-w-0: keep the marquee's wide track from stretching the page grid */}
      <main className="content min-w-0">
        <HeroSection />
        <ProjectSection />
        <LabSection />
        <Awards />
        <Marquee words={marqueeWords} />
        <PricingTeaser />
        <AboutFooter />
      </main>
    </div>
  );
}
