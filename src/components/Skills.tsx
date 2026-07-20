import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

const groups: { title: string; items: { name: string; level: number }[] }[] = [
  {
    title: "Design",
    items: [
      { name: "Figma", level: 95 },
      { name: "Adobe Photoshop", level: 88 },
      { name: "Adobe Illustrator", level: 85 },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React", level: 92 },
      { name: "Tailwind CSS", level: 95 },
      { name: "JavaScript / TypeScript", level: 90 },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 82 },
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 78 },
    ],
  },
];

const chips = ["Git", "GitHub", "REST APIs", "Responsive Design", "Accessibility", "SEO", "Performance"];

function Bar({ name, level }: { name: string; level: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref}>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-foreground">{name}</span>
        <span className="text-muted-foreground">{level}%</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-primary/60 transition-[width] duration-[1400ms] ease-out"
          style={{ width: visible ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">Skills</span>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              Tools I use to build the
              <span className="text-gradient-gold"> extraordinary.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 100}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur">
                <div className="font-display text-xl font-semibold">{g.title}</div>
                <div className="mt-6 space-y-5">
                  {g.items.map((it) => (
                    <Bar key={it.name} name={it.name} level={it.level} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-10 flex flex-wrap gap-2">
            {chips.map((c) => (
              <span
                key={c}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-foreground/80 backdrop-blur transition hover:border-primary/40 hover:text-primary"
              >
                {c}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
