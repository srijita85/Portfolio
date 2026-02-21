import { Trophy, Medal, Star } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "Smart India Hackathon 2025",
    result: "Winner",
    description:
      "Secured the winning position at SIH 2025, one of India's largest hackathons, demonstrating innovative problem-solving and technical excellence on a national stage.",
    accent: "primary",
  },
  {
    icon: Medal,
    title: "Smart Bengal Hackathon",
    result: "4th Position",
    description:
      "Achieved 4th place among top teams across Bengal, showcasing strong teamwork, rapid prototyping, and data-driven solutions for real-world challenges.",
    accent: "secondary",
  },
];

const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-10 right-0 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-10 left-0 w-64 h-64 rounded-full bg-secondary/10 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="animate-fade-up stagger-1 text-sm font-medium tracking-[0.3em] uppercase text-primary mb-3">
            Recognition
          </p>
          <h2 className="animate-fade-up stagger-2 font-heading text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Achievements</span>
          </h2>
          <p className="animate-fade-up stagger-3 text-muted-foreground max-w-md mx-auto">
            Milestones earned through innovation, grit, and collaborative problem-solving.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {achievements.map((a, i) => {
            const Icon = a.icon;
            return (
              <div
                key={a.title}
                className={`animate-fade-up stagger-${i + 4} glass-card p-8 rounded-2xl flex flex-col items-center text-center group`}
              >
                {/* Icon ring */}
                <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6 bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-9 h-9 text-primary" />
                </div>

                {/* Result badge */}
                <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-primary/10 text-primary mb-4">
                  {a.result}
                </span>

                <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                  {a.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {a.description}
                </p>

                {/* Decorative stars */}
                <div className="flex gap-1 mt-5 text-primary/40">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className={`w-4 h-4 ${j < (i === 0 ? 5 : 4) ? "fill-primary/60 text-primary/60" : ""}`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
