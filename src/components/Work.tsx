import { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Reveal } from "./Reveal";

type Category = "All" | "Web Design" | "UI/UX" | "Development" | "Graphic Design";

type Project = {
  title: string;
  desc: string;
  tech: string[];
  category: Exclude<Category, "All">;
  demo: string;
  study?: string;
  preview?: string;
  color: string;
};

const projects: Project[] = [
  {
    title: "Finwise Mobile Banking App",
    desc: "Modern fintech mobile application for digital banking — onboarding, cards, transfers, and analytics.",
    tech: ["Figma", "React Native", "UI/UX"],
    category: "UI/UX",
    demo: "https://www.figma.com/design/3wpPOF6oPDsyJrxeHUeh8V/Untitled?node-id=475-110",
    color: "from-[oklch(0.38_0.22_262)] to-[oklch(0.22_0.18_262)]",
  },
  {
    title: "Vistara Mall",
    desc: "Modern e-commerce marketplace platform with rich merchandising, search, and checkout.",
    tech: ["React", "Node.js", "MongoDB"],
    category: "Development",
    demo: "https://luxury-real-estate-hub.vercel.app/",
    preview: "https://luxury-real-estate-hub.vercel.app/",
    color: "from-[oklch(0.32_0.2_262)] to-[oklch(0.18_0.14_262)]",
  },
  {
    title: "AutoCare Website",
    desc: "Automotive services website focused on customer acquisition and lead conversion.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Web Design",
    demo: "https://chiboy-three.vercel.app/",
    preview: "https://chiboy-three.vercel.app/",
    color: "from-[oklch(0.42_0.2_262)] to-[oklch(0.26_0.18_262)]",
  },
  {
    title: "Brand Identity Project",
    desc: "Complete branding and graphic design system — logo, palette, typography and brand collateral.",
    tech: ["Illustrator", "Photoshop"],
    category: "Graphic Design",
    demo: "https://www.figma.com/design/T8MUoLzv1E97km2mTnEMDA/Untitled?node-id=0-1",
    color: "from-[oklch(0.36_0.2_262)] to-[oklch(0.2_0.16_262)]",
  },
  {
    title: "Chiboy — Personal Portfolio",
    desc: "My personal developer portfolio — clean typography, smooth motion, focused case studies.",
    tech: ["React", "Tailwind"],
    category: "Development",
    demo: "https://chiboy-three.vercel.app/",
    preview: "https://chiboy-three.vercel.app/",
    color: "from-[oklch(0.4_0.22_262)] to-[oklch(0.22_0.18_262)]",
  },
  {
    title: "Dashboard Interface Study",
    desc: "Data-dense dashboard exploring hierarchy, density, and calm visual language.",
    tech: ["Figma", "Design System"],
    category: "UI/UX",
    demo: "https://www.figma.com/design/3wpPOF6oPDsyJrxeHUeh8V/Untitled?node-id=379-862",
    color: "from-[oklch(0.34_0.18_262)] to-[oklch(0.18_0.14_262)]",
  },
];

const cats: Category[] = ["All", "Web Design", "UI/UX", "Development", "Graphic Design"];

function screenshotUrl(url: string) {
  return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800`;
}

export function Work() {
  const [cat, setCat] = useState<Category>("All");
  const list = useMemo(() => (cat === "All" ? projects : projects.filter((p) => p.category === cat)), [cat]);

  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">Portfolio</span>
              <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
                Selected projects that
                <span className="text-gradient-gold"> move the needle.</span>
              </h2>
            </div>
            <a href="#contact" className="group inline-flex items-center gap-2 text-sm font-medium text-primary">
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 flex flex-wrap gap-2">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-wider transition ${
                  cat === c
                    ? "border-primary bg-primary text-primary-foreground shadow-elegant"
                    : "border-white/10 bg-white/5 text-foreground/70 hover:border-primary/40 hover:text-primary"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {list.map((p, i) => (
            <Reveal key={p.title} delay={i * 60}>
              <article
                className={`group relative flex h-[480px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br p-8 text-foreground shadow-elegant transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_80px_-20px_oklch(0.58_0.22_262/0.5)] sm:p-10 ${p.color}`}
              >
                {p.preview && (
                  <img
                    src={screenshotUrl(p.preview)}
                    alt={`${p.title} preview`}
                    loading="lazy"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 transition-opacity duration-700 group-hover:opacity-45"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 opacity-20 mix-blend-overlay [background:radial-gradient(circle_at_20%_20%,white,transparent_50%)]" />
                <div className="relative flex items-start justify-between">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-wider backdrop-blur">
                    {p.category}
                  </span>
                  <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <div className="relative">
                  <h3 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{p.title}</h3>
                  <p className="mt-3 max-w-md text-sm text-white/80">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium backdrop-blur">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition hover:-translate-y-0.5"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={p.study ?? p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur transition hover:bg-white/15"
                    >
                      View Case Study
                    </a>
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
