import { Reveal } from "./Reveal";
import {
  Brain,
  Users,
  Code2,
  Rocket,
  MessagesSquare,
  Focus,
  Sparkles,
  Handshake,
} from "lucide-react";

const items = [
  { icon: Brain, title: "Creative Problem Solving", d: "Unusual constraints, elegant answers." },
  { icon: Users, title: "User-Centered Design", d: "Research-driven decisions, not opinions." },
  { icon: Code2, title: "Clean & Scalable Code", d: "Maintainable systems built to last." },
  { icon: Rocket, title: "Fast Delivery", d: "Predictable timelines without cutting corners." },
  { icon: MessagesSquare, title: "Professional Communication", d: "Clear updates, zero silence." },
  { icon: Focus, title: "Attention to Detail", d: "The 1% that makes the difference." },
  { icon: Sparkles, title: "Modern Design Standards", d: "Trends applied with taste, not by default." },
  { icon: Handshake, title: "Long-Term Support", d: "Partnership beyond project handoff." },
];

export function WhyChooseMe() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Why choose me
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              A partner obsessed with
              <span className="text-gradient-gold"> your outcome.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 50}>
              <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:bg-white/[0.06]">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110">
                  <it.icon className="h-5 w-5" />
                </div>
                <div className="mt-5 font-display text-lg font-semibold">{it.title}</div>
                <div className="mt-2 text-sm text-muted-foreground">{it.d}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
