import { Cpu, BrainCircuit, Trophy } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 tech-grid-bg opacity-50" />

      <div className="relative container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-primary/60 tracking-widest">&lt;section id="about"&gt;</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold gradient-text mt-3 tracking-wider animate-fade-up">
            ABOUT_ME
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-8 lg:p-10 rounded animate-fade-up stagger-2">
            <div className="font-mono text-xs text-primary/40 mb-4">// bio.ts</div>
            <p className="text-base leading-relaxed text-foreground/80 mb-8 font-body">
              A passionate web developer and UI/UX designer with a strong interest in building
              intuitive and responsive digital experiences. Currently honing full stack development
              skills while combining creativity and technical expertise to deliver user-focused solutions.
              Always eager to learn, experiment, and grow in the tech space.
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: Cpu, title: "Full Stack Dev", desc: "End-to-end web solutions" },
                { icon: BrainCircuit, title: "AI Solutions", desc: "Intelligent automation" },
                { icon: Trophy, title: "Hackathons", desc: "Innovation & competition" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`border border-border hover:border-primary/30 p-5 rounded text-center transition-all hover:shadow-[0_0_20px_hsl(142_72%_50%/0.1)] animate-fade-up stagger-${i + 3}`}
                  >
                    <Icon size={24} className="text-primary mx-auto mb-3" />
                    <h3 className="font-heading font-semibold text-xs tracking-wider mb-1">{item.title}</h3>
                    <p className="text-xs text-muted-foreground font-mono">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <span className="font-mono text-xs text-primary/60 tracking-widest">&lt;/section&gt;</span>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
