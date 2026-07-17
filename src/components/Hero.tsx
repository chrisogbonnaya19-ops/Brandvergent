import { ArrowRight, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-gold/20 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div className="min-w-0">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-4 py-1.5 text-xs font-medium tracking-wide text-primary uppercase">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Digital brand & product studio
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Brands that <em className="not-italic text-gradient">converge</em>
              <br />
              at the speed of <span className="text-gradient-gold">vision.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
              BrandVergent is a premium technology studio crafting distinctive brands,
              refined digital products, and marketing experiences that move the market.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-0.5 hover:shadow-gold"
              >
                Start a project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background px-6 py-3.5 text-sm font-medium text-foreground transition hover:border-primary/30 hover:bg-secondary"
              >
                View our work
              </a>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-border pt-8 sm:gap-10">
              {[
                { k: "120+", v: "Projects shipped" },
                { k: "38", v: "Global clients" },
                { k: "9y", v: "Craft in motion" },
              ].map((s) => (
                <div key={s.v} className="min-w-0">
                  <dt className="font-display text-3xl font-semibold text-gradient sm:text-4xl">
                    {s.k}
                  </dt>
                  <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-lg">
            <div className="absolute inset-0 -rotate-3 rounded-[2.5rem] bg-gold/20 blur-2xl" />
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-primary/10 shadow-elegant">
              <img
                src={heroImg}
                alt="BrandVergent premium design language"
                width={1600}
                height={1400}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
            </div>
            {/* Floating cards */}
            <div className="absolute -left-4 top-10 animate-float glass rounded-2xl px-4 py-3 shadow-soft sm:-left-8">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Studio index
              </div>
              <div className="mt-1 font-display text-xl font-semibold text-gradient">
                98.6
              </div>
            </div>
            <div className="absolute -right-2 bottom-16 glass rounded-2xl px-4 py-3 shadow-soft sm:-right-6">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-gold text-gold-foreground">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Awarded
                  </div>
                  <div className="text-sm font-medium">Design of the Year</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Marquee */}
      <div className="relative mt-24 border-y border-border/70 bg-secondary/40 py-6">
        <div className="flex animate-[marquee_40s_linear_infinite] gap-16 whitespace-nowrap px-4 text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-16">
              {["Forbes", "TechCrunch", "Awwwards", "Y Combinator", "Fast Company", "Wired", "Behance", "The Verge"].map(
                (n) => (
                  <span key={n} className="flex items-center gap-16">
                    {n}
                    <span className="text-gold">◆</span>
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0);} to { transform: translateX(-50%);} }`}</style>
    </section>
  );
}
