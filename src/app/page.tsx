import { AboutSection } from "@/components/about-section";
import { AchievementsSection } from "@/components/achievements-section";
import { ApproachSection } from "@/components/approach-section";
import { ContactSection } from "@/components/contact-section";
import { Hero } from "@/components/hero";
import { ProjectsSection } from "@/components/projects-section";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <ProjectsSection />
      <ApproachSection />
      <AchievementsSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
