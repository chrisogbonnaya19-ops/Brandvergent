import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import profileAsset from "@/assets/profile.png.asset.json";

function useCounter(target: number, suffix = "", start = false, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return `${val}${suffix}`;
}

function Counter({ target, suffix, label }: { target: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setStart(true), { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const v = useCounter(target, suffix ?? "", start);
  return (
    <div ref={ref} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
      <div className="font-display text-4xl font-semibold text-gradient-gold">{v}</div>
      <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

const timeline = [
  { y: "2022", t: "Started design journey", d: "First self-taught steps into UI and web design." },
  { y: "2025", t: "Certified at Flip to Tech · FCMB", d: "Formal UI/UX, Web Design, and Frontend training." },
  { y: "2024", t: "Full-stack expansion", d: "Added backend, APIs, and scalable architecture." },
  { y: "2026", t: "50+ shipped projects", d: "Serving founders and teams across three continents." },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 shadow-elegant">
            <img
              src={profileAsset.url}
              alt="Chris Ogbonnaya"
              width={1600}
              height={2000}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="font-display text-3xl text-foreground sm:text-4xl">
                Design meets engineering.
              </div>
              <div className="mt-2 text-sm text-foreground/70">
                Lagos, Nigeria · Available worldwide
              </div>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
              About Chris
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              Beautiful, user-friendly &
              <span className="text-gradient-gold"> performance-driven.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 text-lg text-muted-foreground">
              I am a passionate Web Designer, UI/UX Designer, Graphic Designer, Front-End
              Developer, and Back-End Developer dedicated to creating exceptional digital
              experiences. I combine creativity, strategy, and technology to help
              businesses build strong online identities and scalable digital products.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-4 text-base text-muted-foreground">
              My mission is to design products that are beautiful, user-friendly, and
              performance-driven — from first sketch to shipped code.
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-10 grid grid-cols-2 gap-4">
              <Counter target={50} suffix="+" label="Projects completed" />
              <Counter target={20} suffix="+" label="Happy clients" />
              <Counter target={3} suffix="+" label="Years experience" />
              <Counter target={100} suffix="%" label="Client satisfaction" />
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-10">
              <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">Journey</div>
              <ol className="mt-4 space-y-4 border-l border-white/10 pl-6">
                {timeline.map((it) => (
                  <li key={it.y} className="relative">
                    <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-primary shadow-[0_0_0_4px_oklch(0.58_0.22_262/0.15)]" />
                    <div className="font-display text-sm font-semibold text-primary">{it.y}</div>
                    <div className="font-display text-base font-semibold text-foreground">{it.t}</div>
                    <div className="text-sm text-muted-foreground">{it.d}</div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
