import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

const skills = [
  { name: "UI / UX Design", level: 95 },
  { name: "Web Design", level: 92 },
  { name: "Frontend Development (React, TS)", level: 90 },
  { name: "Backend Development (Node, Postgres)", level: 82 },
  { name: "Branding & Visual Identity", level: 88 },
  { name: "Graphic Design", level: 85 },
];

function Bar({ name, level }: { name: string; level: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="font-display text-sm text-muted-foreground">{level}%</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary via-primary to-gold transition-[width] duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: shown ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <div className="lg:sticky lg:top-32">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
              Craft matrix
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              A toolkit tuned for
              <span className="text-gradient"> real product outcomes.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              Years of shipping across design and engineering — sharpened on production
              projects, not slide decks.
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
            {skills.map((s) => (
              <Bar key={s.name} {...s} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
