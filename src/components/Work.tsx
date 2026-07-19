import { useEffect, useState } from "react";
import { ArrowUpRight, X, ExternalLink, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";

type Project = {
  tag: string;
  title: string;
  desc: string;
  color: string;
  stat: string;
  href: string;
  preview: string | null;
  overview: string;
  role: string;
  year: string;
  stack: string[];
  highlights: string[];
};

const projects: Project[] = [
  {
    tag: "Personal Portfolio · Frontend",
    title: "Chiboy — Personal Portfolio",
    desc: "My personal developer portfolio: clean typography, smooth motion, and a focused case-study experience.",
    color: "from-[oklch(0.32_0.08_258)] to-[oklch(0.22_0.06_255)]",
    stat: "Featured build",
    href: "https://chiboy-three.vercel.app/",
    preview: "https://chiboy-three.vercel.app/",
    overview:
      "A focused personal portfolio built to showcase engineering craft — restrained typography, deliberate motion, and content-first layouts that let the work breathe.",
    role: "Design & Development",
    year: "2025",
    stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    highlights: [
      "Custom scroll-triggered animations without third-party bloat",
      "Fully responsive down to 320px with fluid typography",
      "Performance-first: 95+ Lighthouse across the board",
    ],
  },
  {
    tag: "Real Estate · Web + Product",
    title: "Luxury Real Estate Hub",
    desc: "A boutique property marketplace concept — editorial layouts, listing search, and refined brand system.",
    color: "from-[oklch(0.38_0.09_262)] to-[oklch(0.28_0.07_255)]",
    stat: "Live prototype",
    href: "https://luxury-real-estate-hub.vercel.app/",
    preview: "https://luxury-real-estate-hub.vercel.app/",
    overview:
      "A boutique property marketplace concept designed around editorial storytelling — listings feel curated, not catalogued. Built to demonstrate premium product thinking end-to-end.",
    role: "Product Design & Frontend",
    year: "2025",
    stack: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    highlights: [
      "Editorial listing cards with hero imagery and refined typography",
      "Search & filtering flow tuned for high-intent buyers",
      "Cohesive brand system: color, type, and iconography",
    ],
  },
  {
    tag: "UI/UX · Figma Case Study",
    title: "Mobile Product Concept",
    desc: "End-to-end product design in Figma — user flows, high-fidelity mockups, and an interactive prototype.",
    color: "from-[oklch(0.75_0.14_78)] to-[oklch(0.55_0.13_60)]",
    stat: "Design system included",
    href: "https://www.figma.com/design/3wpPOF6oPDsyJrxeHUeh8V/Untitled?node-id=475-110",
    preview: null,
    overview:
      "An end-to-end mobile product exploration — from user flows and wireframes to high-fidelity screens and an interactive Figma prototype ready for user testing.",
    role: "UI/UX Designer",
    year: "2025",
    stack: ["Figma", "Auto Layout", "Variables", "Prototyping"],
    highlights: [
      "Complete user flows mapped from onboarding to core loop",
      "Reusable component library and design tokens",
      "Interactive prototype linked in the Figma file",
    ],
  },
  {
    tag: "UI/UX · Figma Case Study",
    title: "Dashboard Interface Study",
    desc: "Data-dense dashboard design exploring hierarchy, density, and calm visual language.",
    color: "from-[oklch(0.4_0.09_262)] to-[oklch(0.3_0.08_258)]",
    stat: "Figma source available",
    href: "https://www.figma.com/design/3wpPOF6oPDsyJrxeHUeh8V/Untitled?node-id=379-862",
    preview: null,
    overview:
      "A data-dense dashboard study focused on making complex information feel calm — clear hierarchy, restrained color, and a layout that scales from summary to detail.",
    role: "UI Designer",
    year: "2025",
    stack: ["Figma", "Design Tokens", "Data Visualization"],
    highlights: [
      "Hierarchy system for metrics, tables, and secondary widgets",
      "Calm palette that keeps focus on the data",
      "Modular components that adapt across breakpoints",
    ],
  },
  {
    tag: "UI/UX · Figma Case Study",
    title: "Brand Landing Concept",
    desc: "A landing page concept built around a bold hero and progressive disclosure.",
    color: "from-[oklch(0.36_0.07_260)] to-[oklch(0.24_0.05_255)]",
    stat: "Prototype ready",
    href: "https://www.figma.com/design/T8MUoLzv1E97km2mTnEMDA/Untitled?node-id=0-1",
    preview: null,
    overview:
      "A brand-forward landing concept built around a confident hero and progressive disclosure — pacing the story so visitors absorb the value before the CTA.",
    role: "UI/UX Designer",
    year: "2025",
    stack: ["Figma", "Type System", "Prototyping"],
    highlights: [
      "Hero + narrative sections tuned for scannability",
      "Type scale designed for editorial rhythm",
      "Prototype flow ready for stakeholder review",
    ],
  },
];

function screenshotUrl(url: string) {
  return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800`;
}

export function Work() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = active !== null ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  const p = active !== null ? projects[active] : null;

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
              <button
                type="button"
                onClick={() => setActive(i)}
                className={`group relative flex h-[460px] w-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-left text-primary-foreground shadow-elegant transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_-20px_rgba(10,37,64,0.4)] sm:p-10 ${p.color}`}
              >
                {p.preview && (
                  <img
                    src={screenshotUrl(p.preview)}
                    alt={`${p.title} preview`}
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 transition-all duration-700 group-hover:scale-105 group-hover:opacity-45"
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
                    View case study
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {p && (
        <div
          className="fixed inset-0 z-[100] overflow-y-auto bg-black/70 backdrop-blur-md animate-fade-in"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex min-h-full items-start justify-center p-4 sm:p-8">
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-background shadow-2xl animate-scale-in"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>

              <div className={`relative h-72 overflow-hidden bg-gradient-to-br ${p.color} sm:h-96`}>
                {p.preview && (
                  <img
                    src={screenshotUrl(p.preview)}
                    alt={`${p.title} preview`}
                    className="absolute inset-0 h-full w-full object-cover opacity-50"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-primary-foreground sm:p-10">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-wider backdrop-blur">
                    {p.tag}
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-5xl">
                    {p.title}
                  </h3>
                </div>
              </div>

              <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[1.5fr_1fr]">
                <div>
                  <h4 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
                    Overview
                  </h4>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {p.overview}
                  </p>

                  <h4 className="mt-8 text-xs font-medium uppercase tracking-[0.25em] text-gold">
                    Highlights
                  </h4>
                  <ul className="mt-3 space-y-3">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6 rounded-2xl border border-border bg-secondary/40 p-6">
                  <div>
                    <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                      Role
                    </div>
                    <div className="mt-1 text-sm font-medium">{p.role}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                      Year
                    </div>
                    <div className="mt-1 text-sm font-medium">{p.year}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                      Stack
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-border bg-background px-3 py-1 text-xs"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-elegant"
                  >
                    Visit project
                    <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
