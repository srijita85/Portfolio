const skillCategories = [
  {
    title: "Languages",
    prefix: "lang",
    skills: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"],
  },
  {
    title: "Frameworks",
    prefix: "fw",
    skills: ["ReactJS", "NextJS", "MongoDB", "Auth0", "Tailwind CSS", "Redux", "Flutter", "Node.js", "Express.js"],
  },
  {
    title: "Expertise",
    prefix: "exp",
    skills: ["Backend & Frontend Dev", "REST API Development", "UI/UX Design", "Machine Learning", "Communication & Leadership"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid-bg opacity-30" />
      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-primary/60 tracking-widest">$ npm list --depth=0</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold gradient-text mt-3 tracking-wider animate-fade-up">
            TECH_STACK
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.title}
              className="glass-card p-6 rounded animate-fade-up"
              style={{ animationDelay: `${(i + 1) * 0.15}s` }}
            >
              <div className="font-mono text-[10px] text-primary/50 mb-1">// {cat.prefix}.config</div>
              <h3 className="font-heading font-bold text-xs tracking-wider mb-4 text-primary">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-mono rounded border border-primary/15 text-foreground/80 bg-primary/5 hover:border-primary/40 hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_15px_hsl(142_72%_50%/0.1)] transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
