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
    <section id="education" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="font-heading text-4xl lg:text-5xl font-bold gradient-text text-center mb-16 animate-fade-up">
          Education
        </h2>

        <div className="max-w-2xl mx-auto space-y-0">
          {educationData.map((edu, i) => (
            <div key={i} className="relative flex gap-6 animate-fade-up" style={{ animationDelay: `${(i + 1) * 0.15}s` }}>
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground shrink-0">
                  <GraduationCap size={20} />
                </div>
                {i < educationData.length - 1 && (
                  <div className="w-0.5 flex-1 bg-border my-2" />
                )}
              </div>

              <div className="glass-card p-6 rounded-2xl mb-6 flex-1">
                <span className="text-xs font-semibold text-primary tracking-wider uppercase">{edu.period}</span>
                <h3 className="font-heading text-lg font-bold mt-1">{edu.institution}</h3>
                <p className="text-sm text-muted-foreground mt-1">{edu.degree}</p>
                {edu.detail && <p className="text-xs text-muted-foreground/70 mt-1">{edu.detail}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
