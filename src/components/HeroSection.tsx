import profilePhoto from "@/assets/profile-photo.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-background/40" />

      {/* Floating blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-secondary/30 blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
      <div className="absolute top-1/2 left-1/3 w-48 h-48 rounded-full bg-accent/20 blur-3xl animate-float" style={{ animationDelay: "0.8s" }} />

      <div className="relative z-10 container mx-auto px-6 py-32">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Profile card */}
          <div className="animate-fade-up stagger-1">
            <div className="glass-card p-2 rounded-3xl animate-pulse-glow">
              <img
                src={profilePhoto}
                alt="Srijita Saha"
                className="w-56 h-56 lg:w-72 lg:h-72 rounded-2xl object-cover"
              />
            </div>
          </div>

          {/* Text content */}
          <div className="text-center lg:text-left max-w-2xl">
            <p className="animate-fade-up stagger-2 text-sm font-medium tracking-[0.3em] uppercase text-primary mb-4">
              Hello, I'm
            </p>
            <h1 className="animate-fade-up stagger-3 font-heading text-5xl lg:text-7xl font-extrabold leading-tight mb-4">
              <span className="gradient-text">Srijita Saha</span>
            </h1>
            <p className="animate-fade-up stagger-4 font-heading text-lg lg:text-xl font-medium text-muted-foreground mb-6">
              Web Developer · UI/UX Designer · Backend Developer
            </p>
            <p className="animate-fade-up stagger-5 text-base text-muted-foreground/80 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Building intuitive, responsive, and AI-powered digital experiences.
            </p>
            <div className="animate-fade-up stagger-6 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#projects"
                className="gradient-primary text-primary-foreground px-8 py-3.5 rounded-xl font-semibold text-sm tracking-wide hover:opacity-90 transition-opacity shadow-lg"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="glass-card px-8 py-3.5 rounded-xl font-semibold text-sm tracking-wide text-foreground hover:bg-primary/5"
              >
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
