import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import InnovationSection from "@/components/InnovationSection";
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
      <ContactSection />

      {/* Footer */}
      <footer className="py-8 text-center border-t border-border">
        <p className="text-xs font-mono text-muted-foreground">
          <span className="text-primary/40">&gt;</span> © 2025 <span className="text-primary">srijita_saha</span> // built with passion
        </p>
      </footer>
    </div>
  );
};

export default Index;
