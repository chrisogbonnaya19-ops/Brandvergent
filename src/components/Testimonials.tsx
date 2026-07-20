import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Reveal } from "./Reveal";

const items = [
  {
    q: "Chris transformed our vision into an amazing digital product. The attention to detail was exceptional.",
    a: "Chinaza Okafor",
    r: "CEO, Northline Capital",
  },
  {
    q: "Professional, creative, and highly skilled. We would definitely work with Chris again.",
    a: "Ikenna Nwosu",
    r: "Founder, Maison Ora",
  },
  {
    q: "Outstanding design quality and development expertise. He shipped exactly what we needed — beautifully.",
    a: "Adaeze Obi",
    r: "VP Product, Loom.OS",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % items.length), 6000);
    return () => clearInterval(t);
  }, []);
  const cur = items[i];
  return (
    <section id="testimonials" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(circle_at_30%_30%,oklch(0.4_0.22_262/0.6),transparent_55%),radial-gradient(circle_at_70%_70%,oklch(0.3_0.2_262/0.5),transparent_55%)]" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Testimonials
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              Words from people I've
              <span className="text-gradient-gold"> shipped with.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-14">
          <figure
            key={cur.a}
            className="animate-fade-in rounded-3xl border border-white/10 glass-dark p-10 text-center shadow-elegant sm:p-14"
          >
            <Quote className="mx-auto h-10 w-10 text-primary" />
            <div className="mt-4 flex justify-center gap-1 text-primary">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-6 text-xl leading-relaxed text-foreground/90 sm:text-2xl">
              "{cur.q}"
            </blockquote>
            <figcaption className="mt-8">
              <div className="font-display text-lg font-semibold">{cur.a}</div>
              <div className="text-sm text-muted-foreground">{cur.r}</div>
            </figcaption>
          </figure>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              aria-label="Previous"
              onClick={() => setI((v) => (v - 1 + items.length) % items.length)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-foreground transition hover:border-primary/40 hover:text-primary"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {items.map((_, k) => (
                <button
                  key={k}
                  aria-label={`Go to ${k + 1}`}
                  onClick={() => setI(k)}
                  className={`h-2 rounded-full transition-all ${
                    k === i ? "w-8 bg-primary" : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
            <button
              aria-label="Next"
              onClick={() => setI((v) => (v + 1) % items.length)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-foreground transition hover:border-primary/40 hover:text-primary"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
