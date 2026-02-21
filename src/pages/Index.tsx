import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import InnovationSection from "@/components/InnovationSection";
import AchievementsSection from "@/components/AchievementsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <ExperienceSection />
      <SkillsSection />
      <ServicesSection />
      <ProjectsSection />
      <InnovationSection />
      <AchievementsSection />
      <ContactSection />

      {/* Footer */}
      <footer className="py-8 text-center border-t border-border/50">
        <p className="text-sm text-muted-foreground">
          © 2025 <span className="gradient-text font-semibold">Srijita Saha</span>. Built with passion.
        </p>
      </footer>
    </div>
  );
};

export default Index;
