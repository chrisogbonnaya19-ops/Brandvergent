import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const projects = [
  {
    tag: "Personal Portfolio · Frontend",
    title: "Chiboy — Personal Portfolio",
    desc: "My personal developer portfolio: clean typography, smooth motion, and a focused case-study experience.",
    color: "from-[oklch(0.32_0.08_258)] to-[oklch(0.22_0.06_255)]",
    stat: "Featured build",
    href: "https://chiboy-three.vercel.app/",
    preview: "https://chiboy-three.vercel.app/",
  },
  {
    tag: "Real Estate · Web + Product",
    title: "Luxury Real Estate Hub",
    desc: "A boutique property marketplace concept — editorial layouts, listing search, and refined brand system.",
    color: "from-[oklch(0.38_0.09_262)] to-[oklch(0.28_0.07_255)]",
    stat: "Live prototype",
    href: "https://luxury-real-estate-hub.vercel.app/",
    preview: "https://luxury-real-estate-hub.vercel.app/",
  },
  {
    tag: "UI/UX · Figma Case Study",
    title: "Mobile Product Concept",
    desc: "End-to-end product design in Figma — user flows, high-fidelity mockups, and an interactive prototype.",
    color: "from-[oklch(0.75_0.14_78)] to-[oklch(0.55_0.13_60)]",
    stat: "Design system included",
    href: "https://www.figma.com/design/3wpPOF6oPDsyJrxeHUeh8V/Untitled?node-id=475-110",
    preview: null,
  },
  {
    tag: "UI/UX · Figma Case Study",
    title: "Dashboard Interface Study",
    desc: "Data-dense dashboard design exploring hierarchy, density, and calm visual language.",
    color: "from-[oklch(0.4_0.09_262)] to-[oklch(0.3_0.08_258)]",
    stat: "Figma source available",
    href: "https://www.figma.com/design/3wpPOF6oPDsyJrxeHUeh8V/Untitled?node-id=379-862",
    preview: null,
  },
  {
    tag: "UI/UX · Figma Case Study",
    title: "Brand Landing Concept",
    desc: "A landing page concept built around a bold hero and progressive disclosure.",
    color: "from-[oklch(0.36_0.07_260)] to-[oklch(0.24_0.05_255)]",
    stat: "Prototype ready",
    href: "https://www.figma.com/design/T8MUoLzv1E97km2mTnEMDA/Untitled?node-id=0-1",
    preview: null,
  },
];

function screenshotUrl(url: string) {
  return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800`;
}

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
                Projects that
                <span className="text-gradient"> compound over time.</span>
              </h2>
            </div>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              Let's build together
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className={`group relative flex h-[460px] flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-primary-foreground shadow-elegant transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_-20px_rgba(10,37,64,0.4)] sm:p-10 ${p.color}`}
              >
                {p.preview && (
                  <img
                    src={screenshotUrl(p.preview)}
                    alt={`${p.title} preview`}
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 transition-opacity duration-700 group-hover:opacity-45"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute inset-0 opacity-30 mix-blend-overlay [background:radial-gradient(circle_at_20%_20%,white,transparent_50%)]" />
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
                  <p className="mt-3 max-w-md text-sm text-white/80">{p.desc}</p>
                  <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {p.stat}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
