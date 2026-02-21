import { Rocket, Trophy, Lightbulb } from "lucide-react";

const InnovationSection = () => {
  return (
    <section id="innovation" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid-bg opacity-30" />
      <div className="absolute top-1/2 left-0 w-96 h-96 -translate-y-1/2 rounded-full bg-primary/3 blur-[100px]" />

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-primary/60 tracking-widest">$ cat innovation.md</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold gradient-text mt-3 tracking-wider animate-fade-up">
            INNOVATION
          </h2>
        </div>

        <div className="max-w-3xl mx-auto glass-card p-8 lg:p-10 rounded animate-fade-up stagger-2">
          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            {[
              { icon: Rocket, label: "Dizitup", desc: "Backend Developer at AI-based SaaS Startup" },
              { icon: Trophy, label: "Smart Bengal", desc: "Hackathon Participant" },
              { icon: Lightbulb, label: "Smart India", desc: "Hackathon Participant" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="text-center animate-fade-up" style={{ animationDelay: `${(i + 2) * 0.15}s` }}>
                  <div className="w-12 h-12 rounded border border-primary/30 bg-primary/10 flex items-center justify-center text-primary mx-auto mb-3 hover:bg-primary/20 hover:border-primary/50 hover:shadow-[0_0_20px_hsl(142_72%_50%/0.15)] transition-all">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-heading font-bold text-xs tracking-wider">{item.label}</h3>
                  <p className="text-xs text-muted-foreground mt-1 font-mono">{item.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="border-t border-border pt-6">
            <p className="text-sm text-foreground/70 text-center leading-relaxed font-body">
              Driven by a passion for innovation, AI integration, and building scalable solutions
              that create real-world impact. Actively participating in national-level hackathons
              and contributing to startup ecosystems.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InnovationSection;
