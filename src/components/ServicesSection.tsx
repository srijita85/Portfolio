import { Palette, Globe, Smartphone, Cloud } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Wireframing, prototyping, user research, responsive interface design.",
    cmd: "design",
  },
  {
    icon: Globe,
    title: "Web Dev",
    desc: "Full stack development using MERN/NextJS, secure authentication, REST APIs.",
    cmd: "web",
  },
  {
    icon: Smartphone,
    title: "App Dev",
    desc: "Cross-platform app development using Flutter.",
    cmd: "mobile",
  },
  {
    icon: Cloud,
    title: "SaaS",
    desc: "AI-based scalable backend systems, cloud-ready architectures.",
    cmd: "saas",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid-bg opacity-30" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-primary/3 blur-[100px]" />

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-primary/60 tracking-widest">$ ls services/</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold gradient-text mt-3 tracking-wider animate-fade-up">
            SERVICES
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="glass-card p-6 rounded group animate-fade-up"
                style={{ animationDelay: `${(i + 1) * 0.12}s` }}
              >
                <div className="font-mono text-[10px] text-primary/40 mb-3">./{svc.cmd}</div>
                <div className="w-10 h-10 rounded border border-primary/30 bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary/20 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_hsl(142_72%_50%/0.15)] transition-all">
                  <Icon size={18} />
                </div>
                <h3 className="font-heading font-bold text-xs tracking-wider mb-2">{svc.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed font-body">{svc.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
