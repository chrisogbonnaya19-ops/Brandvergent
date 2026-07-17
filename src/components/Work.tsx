import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const projects = [
  {
    tag: "Fintech · Brand + Product",
    title: "Northline Capital",
    desc: "A private-wealth platform reimagined with editorial calm and institutional trust.",
    color: "from-[oklch(0.32_0.08_258)] to-[oklch(0.22_0.06_255)]",
    stat: "+218% qualified inbound",
  },
  {
    tag: "SaaS · Interface System",
    title: "Loom.OS",
    desc: "Design system and dashboard suite for a workflow platform used by 40k teams.",
    color: "from-[oklch(0.38_0.09_262)] to-[oklch(0.28_0.07_255)]",
    stat: "9x faster shipping",
  },
  {
    tag: "Luxury · E-commerce",
    title: "Maison Ora",
    desc: "Storytelling-first commerce for a Parisian atelier, rebuilt end-to-end.",
    color: "from-[oklch(0.75_0.14_78)] to-[oklch(0.55_0.13_60)]",
    stat: "3.6x conversion lift",
  },
  {
    tag: "Health · Mobile app",
    title: "Kairo Health",
    desc: "A calmer approach to preventive care, designed for daily engagement.",
    color: "from-[oklch(0.4_0.09_262)] to-[oklch(0.3_0.08_258)]",
    stat: "4.9 App Store rating",
  },
];

export function Work() {
  return (
    <section id="work" className="relative bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
                Selected work
              </span>
              <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
                Work that
                <span className="text-gradient"> compounds over time.</span>
              </h2>
            </div>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              Explore case studies
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <article
                className={`group relative flex h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-primary-foreground shadow-elegant transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_-20px_rgba(10,37,64,0.4)] sm:p-10 ${p.color}`}
              >
                <div className="absolute inset-0 opacity-40 mix-blend-overlay [background:radial-gradient(circle_at_20%_20%,white,transparent_50%)]" />
                <div className="relative flex items-start justify-between">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-wider backdrop-blur">
                    {p.tag}
                  </span>
                  <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <div className="relative">
                  <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm text-white/75">{p.desc}</p>
                  <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {p.stat}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
