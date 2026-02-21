import { GraduationCap } from "lucide-react";

const educationData = [
  {
    institution: "Techno Main Salt Lake, Kolkata",
    degree: "B.Tech in Computer Science",
    period: "2023 – 2027",
    detail: "Affiliated to MAKAUT University",
  },
  {
    institution: "Aditya Academy Secondary School, Barasat",
    degree: "Higher Secondary & Secondary Education",
    period: "2019 – 2023",
    detail: "",
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid-bg opacity-30" />
      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-primary/60 tracking-widest">$ cat education.log</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold gradient-text mt-3 tracking-wider animate-fade-up">
            EDUCATION
          </h2>
        </div>

        <div className="max-w-2xl mx-auto space-y-0">
          {educationData.map((edu, i) => (
            <div key={i} className="relative flex gap-6 animate-fade-up" style={{ animationDelay: `${(i + 1) * 0.15}s` }}>
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded border border-primary/40 bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <GraduationCap size={18} />
                </div>
                {i < educationData.length - 1 && (
                  <div className="w-px flex-1 bg-primary/20 my-2" />
                )}
              </div>

              <div className="glass-card p-6 rounded mb-6 flex-1">
                <span className="font-mono text-[10px] font-bold text-primary tracking-wider">{edu.period}</span>
                <h3 className="font-heading text-sm font-bold mt-2 tracking-wide">{edu.institution}</h3>
                <p className="text-sm text-muted-foreground mt-1 font-body">{edu.degree}</p>
                {edu.detail && <p className="text-xs text-muted-foreground/60 mt-1 font-mono">{edu.detail}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
