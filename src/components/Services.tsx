import { Reveal } from "./Reveal";
import { Palette, Code2, Server, Layers, Sparkles, PenTool } from "lucide-react";

const services = [
  {
    icon: Layers,
    title: "UI / UX Design",
    desc: "Research-driven interfaces that feel effortless — wireframes, prototypes, and polished design systems.",
  },
  {
    icon: Palette,
    title: "Web Design",
    desc: "Editorial, conversion-focused layouts crafted in Figma and translated pixel-perfect to code.",
  },
  {
    icon: Code2,
    title: "Frontend Development",
    desc: "Fast, accessible React & TypeScript builds with refined motion, responsiveness, and craft.",
  },
  {
    icon: Server,
    title: "Backend Development",
    desc: "APIs, databases, and auth architected for scale — Node, Postgres, and modern serverless stacks.",
  },
  {
    icon: Sparkles,
    title: "Branding",
    desc: "Logos, visual systems, and brand guidelines that give companies a distinctive, lasting presence.",
  },
  {
    icon: PenTool,
    title: "Graphic Design",
    desc: "Print, social, and marketing collateral engineered to communicate clearly and look unmistakable.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
              What I do
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              A full-stack studio of
              <span className="text-gradient"> one.</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Six disciplines, one point of convergence. From first sketch to shipped
              product, every layer is handled with the same standard of craft.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <article className="group relative h-full bg-card p-8 transition-all duration-500 hover:bg-primary hover:text-primary-foreground sm:p-10">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/5 text-primary transition-all duration-500 group-hover:bg-gold group-hover:text-gold-foreground">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground transition-colors duration-500 group-hover:text-primary-foreground/80">
                  {s.desc}
                </p>
                <span className="absolute right-6 top-6 font-display text-xs text-muted-foreground/40 group-hover:text-gold">
                  0{i + 1}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
