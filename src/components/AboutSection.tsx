const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <div className="relative container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl lg:text-5xl font-bold gradient-text inline-block animate-fade-up">
            About Me
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="glass-card p-8 lg:p-12 rounded-3xl animate-fade-up stagger-2">
            <p className="text-lg leading-relaxed text-foreground/80 mb-8">
              A passionate web developer and UI/UX designer with a strong interest in building
              intuitive and responsive digital experiences. Currently honing full stack development
              skills while combining creativity and technical expertise to deliver user-focused solutions.
              Always eager to learn, experiment, and grow in the tech space.
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { icon: "🔧", title: "Full Stack Dev", desc: "End-to-end web solutions" },
                { icon: "🤖", title: "AI Solutions", desc: "Intelligent automation" },
                { icon: "🏆", title: "Hackathons", desc: "Innovation & competition" },
              ].map((item, i) => (
                <div
                  key={item.title}
                  className={`glass-card p-5 rounded-2xl text-center animate-fade-up stagger-${i + 3}`}
                >
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-heading font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
