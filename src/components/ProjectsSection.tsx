import { useState } from "react";
import { X } from "lucide-react";

const projects = [
  {
    title: "BharatSe",
    subtitle: "E-Commerce Community Platform",
    tags: ["React", "Node.js", "MongoDB", "ML"],
    points: [
      "Community-based platform connecting local sellers globally",
      "ML-based personalized product recommendations",
      "Secure authentication & responsive UI",
      "Focus on user engagement and direct trade",
    ],
  },
  {
    title: "TruthScope",
    subtitle: "AI Chrome Extension",
    tags: ["NLP", "Gemini AI", "Chrome Extension", "APIs"],
    points: [
      "Fake news detection using NLP & Gemini AI",
      "Real-time fact-checking APIs",
      "Credibility scoring & misinformation highlighting",
      "Focus on transparency & usability",
    ],
  },
  {
    title: "Crop Residue Tracker",
    subtitle: "CRM Tracking System",
    tags: ["IoT", "Data Analytics", "Hackathon"],
    points: [
      "Real-time tracking of CRM machines",
      "Data-driven solutions for farmers",
      "Focus on sustainability & efficiency",
      "Built during Smart Bengal & Smart India Hackathon",
    ],
  },
];

const ProjectsSection = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="font-heading text-4xl lg:text-5xl font-bold gradient-text text-center mb-16 animate-fade-up">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {projects.map((proj, i) => (
            <div
              key={proj.title}
              className="glass-card p-6 rounded-2xl cursor-pointer group animate-fade-up"
              style={{ animationDelay: `${(i + 1) * 0.15}s` }}
              onClick={() => setOpenIdx(i)}
            >
              <h3 className="font-heading font-bold text-lg gradient-text mb-1">{proj.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{proj.subtitle}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {proj.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 text-[10px] font-semibold rounded-md bg-primary/10 text-primary">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="text-xs text-primary font-medium group-hover:underline">View Details →</span>
            </div>
          ))}
        </div>

        {/* Modal */}
        {openIdx !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm animate-fade-in" onClick={() => setOpenIdx(null)}>
            <div className="glass-card p-8 rounded-3xl max-w-lg w-full animate-scale-in relative" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setOpenIdx(null)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
                <X size={20} />
              </button>
              <h3 className="font-heading text-2xl font-bold gradient-text mb-1">{projects[openIdx].title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{projects[openIdx].subtitle}</p>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {projects[openIdx].tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-primary/10 text-primary">{tag}</span>
                ))}
              </div>
              <ul className="space-y-2">
                {projects[openIdx].points.map((p, j) => (
                  <li key={j} className="text-sm text-foreground/80 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
