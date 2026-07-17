import { Reveal } from "./Reveal";
import { Quote } from "lucide-react";

const items = [
  {
    q: "BrandVergent didn't just redesign our product — they redefined how the market sees us. The convergence of strategy and craft is unmatched.",
    a: "Amelia Osei",
    r: "CEO, Northline Capital",
  },
  {
    q: "Every deliverable felt considered. Every interaction, intentional. It's the studio partnership I'll recommend for the next decade.",
    a: "Marcus Bianchi",
    r: "Founder, Maison Ora",
  },
  {
    q: "They moved faster than teams three times their size and shipped work our board keeps referencing. Rare combination.",
    a: "Priya Ramanathan",
    r: "VP Product, Loom.OS",
  },
];

export function Testimonials() {
  return (
    <section className="relative bg-primary py-24 text-primary-foreground sm:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(circle_at_30%_30%,oklch(0.5_0.1_260),transparent_50%),radial-gradient(circle_at_70%_70%,oklch(0.6_0.14_78),transparent_50%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
              Voices
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              Trusted by founders and
              <span className="text-gradient-gold"> operators worldwide.</span>
            </h2>
          </div>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {items.map((t, i) => (
            <Reveal key={t.a} delay={i * 100}>
              <figure className="flex h-full flex-col justify-between rounded-3xl border border-white/10 glass-dark p-8">
                <Quote className="h-8 w-8 text-gold" />
                <blockquote className="mt-6 text-base leading-relaxed text-white/85">
                  "{t.q}"
                </blockquote>
                <figcaption className="mt-8 border-t border-white/10 pt-5">
                  <div className="font-display text-lg font-semibold">{t.a}</div>
                  <div className="text-xs text-white/60">{t.r}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
