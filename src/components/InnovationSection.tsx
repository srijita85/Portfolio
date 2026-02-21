import { Rocket, Trophy, Lightbulb } from "lucide-react";

const InnovationSection = () => {
  return (
    <section id="innovation" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      <div className="container mx-auto px-6 relative">
        <h2 className="font-heading text-4xl lg:text-5xl font-bold gradient-text text-center mb-16 animate-fade-up">
          Startup & Innovation
        </h2>

        <div className="max-w-3xl mx-auto glass-card p-8 lg:p-12 rounded-3xl animate-fade-up stagger-2">
          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            {[
              { icon: Rocket, label: "Dizitup", desc: "Backend Developer at AI-based SaaS Startup" },
              { icon: Trophy, label: "Smart Bengal", desc: "Hackathon Participant" },
              { icon: Lightbulb, label: "Smart India", desc: "Hackathon Participant" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="text-center animate-fade-up" style={{ animationDelay: `${(i + 2) * 0.15}s` }}>
                  <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-primary-foreground mx-auto mb-3">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-heading font-bold text-sm">{item.label}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                </div>
              );
            })}
          </div>
          <p className="text-sm text-foreground/70 text-center leading-relaxed">
            Driven by a passion for innovation, AI integration, and building scalable solutions
            that create real-world impact. Actively participating in national-level hackathons
            and contributing to startup ecosystems.
          </p>
        </div>
      </div>
    </section>
  );
};

export default InnovationSection;
