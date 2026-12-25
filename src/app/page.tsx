"use client";

import { useState } from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import { AmbientBackground } from "@/components/AmbientBackground";
import { PreloaderIntro } from "@/components/PreloaderIntro";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ImpactMetricsStrip } from "@/components/ImpactMetricsStrip";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { EducationSection } from "@/components/EducationSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#050706] text-[#f4f7f5]">
        <AmbientBackground />
        {!introComplete && (
          <PreloaderIntro onComplete={() => setIntroComplete(true)} />
        )}
        <Navbar />
        <main className="relative z-10">
          <HeroSection />
          <ImpactMetricsStrip />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
          <ContactSection />
        </main>
      </div>
    </LanguageProvider>
  );
}
