import { Users, Monitor, Code } from "lucide-react";

const experiences = [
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
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      <div className="container mx-auto px-6 relative">
        <h2 className="font-heading text-4xl lg:text-5xl font-bold gradient-text text-center mb-16 animate-fade-up">
          Experience
        </h2>

        <div className="max-w-2xl mx-auto space-y-0">
          {experiences.map((exp, i) => {
            const Icon = exp.icon;
            return (
              <div key={i} className="relative flex gap-6 animate-fade-up" style={{ animationDelay: `${(i + 1) * 0.15}s` }}>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground shrink-0">
                    <Icon size={20} />
                  </div>
                  {i < experiences.length - 1 && <div className="w-0.5 flex-1 bg-border my-2" />}
                </div>

                <div className="glass-card p-6 rounded-2xl mb-6 flex-1">
                  <span className="text-xs font-semibold text-primary tracking-wider uppercase">{exp.period}</span>
                  <h3 className="font-heading text-lg font-bold mt-1">{exp.role}</h3>
                  <p className="text-sm text-muted-foreground">{exp.org}</p>
                  <ul className="mt-3 space-y-1.5">
                    {exp.points.map((p, j) => (
                      <li key={j} className="text-sm text-foreground/70 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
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
