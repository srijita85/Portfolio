import { Palette, Globe, Smartphone, Cloud } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "UI/UX Designing",
    desc: "Wireframing, prototyping, user research, responsive interface design.",
  },
  {
    icon: Globe,
    title: "Web Development",
    desc: "Full stack development using MERN/NextJS, secure authentication, REST APIs.",
  },
  {
    icon: Smartphone,
    title: "App Development",
    desc: "Cross-platform app development using Flutter.",
  },
  {
    icon: Cloud,
    title: "SaaS Solutions",
    desc: "AI-based scalable backend systems, cloud-ready architectures.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-secondary/20 blur-3xl" />
      <div className="container mx-auto px-6 relative">
        <h2 className="font-heading text-4xl lg:text-5xl font-bold gradient-text text-center mb-16 animate-fade-up">
          Services
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="glass-card p-6 rounded-2xl text-center group animate-fade-up"
                style={{ animationDelay: `${(i + 1) * 0.12}s` }}
              >
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-primary-foreground mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={24} />
                </div>
                <h3 className="font-heading font-bold text-sm mb-2">{svc.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{svc.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
