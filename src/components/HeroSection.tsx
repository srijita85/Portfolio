import profilePhoto from "@/assets/profile-photo.jpg";
import { ArrowDown, Terminal } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Tech grid background */}
      <div className="absolute inset-0 tech-grid-bg" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />

      {/* Scanline overlay */}
      <div className="absolute inset-0 scanlines opacity-30" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[100px] animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-accent/10 blur-[80px] animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="relative z-10 container mx-auto px-6 py-32">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Profile */}
          <div className="animate-fade-up stagger-1">
            <div className="relative">
              {/* Glowing border frame */}
              <div className="absolute -inset-1 rounded bg-gradient-to-br from-primary/40 via-primary/10 to-accent/30 blur-sm" />
              <div className="relative border border-primary/30 rounded p-1 bg-background">
                <img
                  src={profilePhoto}
                  alt="Srijita Saha"
                  className="w-56 h-56 lg:w-64 lg:h-64 rounded object-cover grayscale-[20%]"
                />
                {/* Scanline on image */}
                <div className="absolute inset-0 scanlines opacity-20 rounded" />
              </div>
              {/* Status indicator */}
              <div className="absolute -bottom-3 -right-3 flex items-center gap-1.5 bg-background border border-primary/30 px-3 py-1 rounded text-[10px] font-mono text-primary">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                ONLINE
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="text-center lg:text-left max-w-2xl">
            {/* Terminal-style intro */}
            <div className="animate-fade-up stagger-2 inline-flex items-center gap-2 px-3 py-1 border border-primary/20 rounded bg-primary/5 mb-6">
              <Terminal size={12} className="text-primary" />
              <span className="text-xs font-mono text-primary tracking-wider">INITIALIZING_PROFILE</span>
            </div>

            <h1 className="animate-fade-up stagger-3 font-heading text-4xl lg:text-6xl font-bold leading-tight mb-4 tracking-wider">
              <span className="gradient-text">SRIJITA</span>
              <br />
              <span className="text-foreground">SAHA</span>
            </h1>

            <div className="animate-fade-up stagger-4 font-mono text-sm text-muted-foreground mb-6 space-y-1">
              <p><span className="text-primary">const</span> role = [</p>
              <p className="pl-4">"Web Developer",</p>
              <p className="pl-4">"UI/UX Designer",</p>
              <p className="pl-4">"Backend Developer"</p>
              <p>];</p>
            </div>

            <p className="animate-fade-up stagger-5 text-sm text-muted-foreground mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0 border-l-2 border-primary/30 pl-4">
              Building intuitive, responsive, and AI-powered digital experiences.
            </p>

            <div className="animate-fade-up stagger-6 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href="#projects"
                className="gradient-primary text-primary-foreground px-8 py-3 rounded font-heading text-xs tracking-[0.2em] uppercase hover:shadow-[0_0_30px_hsl(142_72%_50%/0.3)] transition-shadow"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="border border-primary/30 px-8 py-3 rounded font-heading text-xs tracking-[0.2em] uppercase text-primary hover:bg-primary/5 hover:border-primary/50 transition-all"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-up stagger-8">
          <div className="flex flex-col items-center gap-2 text-primary/40">
            <span className="text-[10px] font-mono tracking-widest">SCROLL</span>
            <ArrowDown size={14} className="animate-float" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
