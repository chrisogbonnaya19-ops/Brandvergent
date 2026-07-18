import { Reveal } from "./Reveal";

const steps = [
  {
    n: "01",
    t: "Discover",
    d: "We immerse in your market, users, and ambitions to define the sharpest edge.",
  },
  {
    n: "02",
    t: "Define",
    d: "Strategy, positioning, and creative direction shaped into a clear roadmap.",
  },
  {
    n: "03",
    t: "Design",
    d: "Brand systems, product surfaces, and content crafted with obsessive detail.",
  },
  {
    n: "04",
    t: "Deliver",
    d: "Engineering, launch, and continuous optimization to compound the outcome.",
  },
];

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
              Our process
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              Deliberate. Distilled.
              <span className="text-gradient"> Delivered.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="relative h-full rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-soft">
                <div className="font-display text-5xl font-light text-gradient-gold">
                  {s.n}
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {s.d}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
