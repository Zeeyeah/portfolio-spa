"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import { AnimatedParagraph } from "@/components/AnimatedParagraph";
import HeroCanvas from "@/three-template/components/HeroCanvas";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { useRef } from "react";
import gsap from 'gsap'
import HeroSection from "@/components/HeroSection";
import ProjectSection from "@/components/ProjectsSection"
import LabSection from "@/components/Lab"
import Awards from "@/components/Awards"
import AboutFooter from "@/components/Footer"


export default function Page() {


  
  return (
    <div className="page">
      
      <main className="content">
        <HeroSection />
        <ProjectSection />
        <LabSection />       
        <Awards />
        <AboutFooter />
      </main>
    </div>
  );
}

