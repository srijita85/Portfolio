import { useState } from "react";
import { Mail, Github, Linkedin, ExternalLink, Send } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 tech-grid-bg opacity-30" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-primary/3 blur-[100px]" />

      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-primary/60 tracking-widest">$ ssh connect@srijita</span>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold gradient-text mt-3 tracking-wider animate-fade-up">
            CONTACT
          </h2>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {/* Form */}
          <form onSubmit={handleSubmit} className="glass-card p-8 rounded space-y-4 animate-fade-up stagger-2">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="w-2 h-2 rounded-full bg-destructive/60" />
              <span className="w-2 h-2 rounded-full bg-muted-foreground/60" />
              <span className="w-2 h-2 rounded-full bg-primary/60" />
              <span className="font-mono text-[10px] text-muted-foreground ml-2">message.new</span>
            </div>

            <div>
              <label className="text-[10px] font-mono text-primary/60 mb-1.5 block tracking-wider">NAME</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded bg-muted/50 border border-border text-sm text-foreground font-body placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_hsl(142_72%_50%/0.1)] transition-all"
                placeholder="your_name"
                required
              />
            </div>
            <div>
              <label className="text-[10px] font-mono text-primary/60 mb-1.5 block tracking-wider">EMAIL</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded bg-muted/50 border border-border text-sm text-foreground font-body placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_hsl(142_72%_50%/0.1)] transition-all"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="text-[10px] font-mono text-primary/60 mb-1.5 block tracking-wider">MESSAGE</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="w-full px-4 py-2.5 rounded bg-muted/50 border border-border text-sm text-foreground font-body placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_hsl(142_72%_50%/0.1)] transition-all resize-none"
                placeholder="your_message..."
                required
              />
            </div>
            <button
              type="submit"
              className="w-full gradient-primary text-primary-foreground py-3 rounded font-heading text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:shadow-[0_0_30px_hsl(142_72%_50%/0.3)] transition-shadow"
            >
              <Send size={14} />
              TRANSMIT
            </button>
          </form>

          {/* Social links */}
          <div className="flex flex-col justify-center gap-3 animate-fade-up stagger-3">
            {[
              { icon: Mail, label: "Email", href: "mailto:srijita@example.com", text: "srijita@example.com" },
              { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com", text: "linkedin.com/in/srijita" },
              { icon: Github, label: "GitHub", href: "https://github.com", text: "github.com/srijita" },
              { icon: ExternalLink, label: "Portfolio", href: "#", text: "srijita.dev" },
            ].map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-4 rounded flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded border border-primary/30 bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 group-hover:border-primary/50 group-hover:shadow-[0_0_15px_hsl(142_72%_50%/0.15)] transition-all">
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground font-mono tracking-wider">{link.label}</p>
                    <p className="text-sm font-body font-medium">{link.text}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
