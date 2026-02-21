const skillCategories = [
  {
    title: "Programming Languages",
    color: "primary",
    skills: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"],
  },
  {
    title: "Frameworks & Tools",
    color: "secondary",
    skills: ["ReactJS", "NextJS", "MongoDB", "Auth0", "Tailwind CSS", "Redux", "Flutter", "Node.js", "Express.js"],
  },
  {
    title: "Expertise",
    color: "accent",
    skills: ["Backend & Frontend Dev", "REST API Development", "UI/UX Design", "Machine Learning", "Communication & Leadership"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="font-heading text-4xl lg:text-5xl font-bold gradient-text text-center mb-16 animate-fade-up">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.title}
              className="glass-card p-6 rounded-2xl animate-fade-up"
              style={{ animationDelay: `${(i + 1) * 0.15}s` }}
            >
              <h3 className="font-heading font-bold text-base mb-4 gradient-text">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-primary/8 text-foreground/80 border border-border/50 hover:bg-primary/15 hover:border-primary/30 transition-colors cursor-default"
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
