import { useState } from "react";
import { X, ExternalLink } from "lucide-react";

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
    title: "CropTracker",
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
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid-bg opacity-30" />
      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-primary/60 tracking-widest">$ ls -la projects/</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold gradient-text mt-3 tracking-wider animate-fade-up">
            PROJECTS
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {projects.map((proj, i) => (
            <div
              key={proj.title}
              className="glass-card p-6 rounded cursor-pointer group animate-fade-up"
              style={{ animationDelay: `${(i + 1) * 0.15}s` }}
              onClick={() => setOpenIdx(i)}
            >
              {/* Terminal header bar */}
              <div className="flex items-center gap-1.5 mb-4">
                <span className="w-2 h-2 rounded-full bg-destructive/60" />
                <span className="w-2 h-2 rounded-full bg-muted-foreground/60" />
                <span className="w-2 h-2 rounded-full bg-primary/60" />
                <span className="font-mono text-[10px] text-muted-foreground ml-2">{proj.title.toLowerCase()}.tsx</span>
              </div>

              <h3 className="font-heading font-bold text-sm tracking-wider text-primary mb-1">{proj.title}</h3>
              <p className="text-xs text-muted-foreground mb-4 font-body">{proj.subtitle}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {proj.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 text-[10px] font-mono rounded border border-primary/20 text-primary/80 bg-primary/5">
                    {tag}
                  </span>
                ))}
              </div>

              <span className="text-xs text-primary font-mono group-hover:underline flex items-center gap-1">
                <ExternalLink size={10} />
                view_details()
              </span>
            </div>
          ))}
        </div>

        {/* Modal */}
        {openIdx !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in" onClick={() => setOpenIdx(null)}>
            <div className="glass-card p-8 rounded max-w-lg w-full animate-scale-in relative border border-primary/20" onClick={(e) => e.stopPropagation()}>
              {/* Terminal bar */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-destructive/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/60" />
                  <span className="w-2.5 h-2.5 rounded-full bg-primary/60" />
                  <span className="font-mono text-xs text-muted-foreground ml-2">{projects[openIdx].title.toLowerCase()}_details.md</span>
                </div>
                <button onClick={() => setOpenIdx(null)} className="text-muted-foreground hover:text-primary transition-colors">
                  <X size={16} />
                </button>
              </div>

              <h3 className="font-heading text-xl font-bold text-primary tracking-wider mb-1">{projects[openIdx].title}</h3>
              <p className="text-sm text-muted-foreground mb-4 font-body">{projects[openIdx].subtitle}</p>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {projects[openIdx].tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 text-xs font-mono rounded border border-primary/20 text-primary bg-primary/5">{tag}</span>
                ))}
              </div>
              <ul className="space-y-2">
                {projects[openIdx].points.map((p, j) => (
                  <li key={j} className="text-sm text-foreground/80 flex items-start gap-2 font-body">
                    <span className="text-primary font-mono text-xs mt-0.5">▹</span>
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
