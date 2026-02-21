import { Users, Monitor, Code } from "lucide-react";

const experiences = [
  {
    role: "Outreach Lead",
    org: "Samarth, TMSL",
    period: "2024 – Present",
    icon: Users,
    points: [
      "Increased student participation by 40%",
      "Built campus & external partnerships",
      "Managed social campaigns & PR coordination",
    ],
  },
  {
    role: "Technical Head",
    org: "Samaritans & Ankuran, TMSL",
    period: "2024 – Present",
    icon: Monitor,
    points: [
      "Managed website updates & digital registrations",
      "Oversaw technical execution of events",
      "Designed digital assets & branding materials",
    ],
  },
  {
    role: "Backend Developer",
    org: "Dizitup (AI-Based SaaS Startup)",
    period: "Present",
    icon: Code,
    points: [
      "Contributing to AI-powered SaaS solutions",
      "Backend development & architecture",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid-bg opacity-30" />
      {/* Glow blob */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/3 blur-[100px]" />

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-primary/60 tracking-widest">$ git log --oneline experience</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold gradient-text mt-3 tracking-wider animate-fade-up">
            EXPERIENCE
          </h2>
        </div>

        <div className="max-w-2xl mx-auto space-y-0">
          {experiences.map((exp, i) => {
            const Icon = exp.icon;
            return (
              <div key={i} className="relative flex gap-6 animate-fade-up" style={{ animationDelay: `${(i + 1) * 0.15}s` }}>
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded border border-primary/40 bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Icon size={18} />
                  </div>
                  {i < experiences.length - 1 && <div className="w-px flex-1 bg-primary/20 my-2" />}
                </div>

                <div className="glass-card p-6 rounded mb-6 flex-1">
                  <span className="font-mono text-[10px] font-bold text-primary tracking-wider">{exp.period}</span>
                  <h3 className="font-heading text-sm font-bold mt-2 tracking-wide">{exp.role}</h3>
                  <p className="text-xs text-muted-foreground font-mono">{exp.org}</p>
                  <ul className="mt-3 space-y-1.5">
                    {exp.points.map((p, j) => (
                      <li key={j} className="text-sm text-foreground/70 flex items-start gap-2 font-body">
                        <span className="text-primary font-mono text-xs mt-0.5">▹</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
