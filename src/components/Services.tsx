import { Reveal } from "./Reveal";
import { Palette, Code2, Server, Layers, Sparkles, PenTool } from "lucide-react";

const services = [
  {
    icon: Layers,
    title: "UI / UX Design",
    items: ["User Research", "Wireframing", "Prototyping", "Mobile App Design", "Web App Design"],
  },
  {
    icon: Palette,
    title: "Web Design",
    items: ["Responsive Websites", "Landing Pages", "Corporate Websites", "E-commerce"],
  },
  {
    icon: Code2,
    title: "Front-End Development",
    items: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    icon: Server,
    title: "Back-End Development",
    items: ["Node.js", "Express.js", "API Development", "Database Architecture", "Auth systems"],
  },
  {
    icon: Sparkles,
    title: "Branding",
    items: ["Logo Design", "Brand Identity", "Visual Systems", "Guidelines"],
  },
  {
    icon: PenTool,
    title: "Graphic Design",
    items: ["Social Media Design", "Marketing Materials", "Print", "Illustration"],
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Services
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              A full-stack studio of
              <span className="text-gradient-gold"> one.</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Six disciplines, one point of convergence. From first sketch to shipped
              product, every layer is handled with the same standard of craft.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:bg-white/[0.06] hover:shadow-elegant">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
                    {s.title}
                  </h3>
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <span className="absolute right-2 top-0 font-display text-xs text-muted-foreground/40">
                    0{i + 1}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
