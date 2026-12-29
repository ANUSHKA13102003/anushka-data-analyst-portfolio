import { HeroSection } from "@/components/HeroSection";
import { ProofMetricsBand } from "@/components/ProofMetricsBand";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProofMetricsBand />
      <AboutSection />
      <SkillsSection />
      <FeaturedProjectsSection />
      <ExperienceSection />
      <CredentialsSection />
      <ContactSection />
    </>
  );
}
