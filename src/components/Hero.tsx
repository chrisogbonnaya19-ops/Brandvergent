import { ArrowRight, Github, Instagram, Linkedin, MessageCircle, MouseIcon, Sparkles } from "lucide-react";
import profileAsset from "@/assets/profile.png.asset.json";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      {/* animated background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-hero" />
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-primary/25 blur-3xl animate-blob" />
        <div className="absolute bottom-0 right-10 h-[420px] w-[420px] rounded-full bg-primary/15 blur-3xl animate-blob [animation-delay:-6s]" />
        <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(oklch(1_0_0/0.4)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/0.4)_1px,transparent_1px)] [background-size:56px_56px]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="min-w-0">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-foreground/80 uppercase backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
              Available for freelance & full-time
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Hi, I'm <span className="text-gradient-gold">Chris</span> <span className="inline-block animate-float">👋</span>
              <br />
              <span className="text-2xl font-medium text-foreground/80 sm:text-3xl lg:text-4xl">
                Web Designer · UI/UX · Full-Stack Developer
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
              I design beautiful digital experiences and build powerful web applications
              that help businesses grow, attract customers, and increase revenue.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-0.5 hover:shadow-gold"
              >
                View My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-foreground backdrop-blur transition hover:border-white/30 hover:bg-white/10"
              >
                Contact Me
              </a>
            </div>
          </Reveal>
          <Reveal delay={380}>
            <div className="mt-8 flex items-center gap-3 text-foreground/70">
              <a aria-label="WhatsApp" href="https://wa.me/2348062840158" target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:border-primary/60 hover:bg-primary/10 hover:text-primary">
                <MessageCircle className="h-4 w-4" />
              </a>
              <a aria-label="Instagram" href="https://instagram.com/ogbonnaya_onyekachi_chris" target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:border-primary/60 hover:bg-primary/10 hover:text-primary">
                <Instagram className="h-4 w-4" />
              </a>
              <a aria-label="LinkedIn" href="https://www.linkedin.com/in/ogbonnaya-chris" target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:border-primary/60 hover:bg-primary/10 hover:text-primary">
                <Linkedin className="h-4 w-4" />
              </a>
              <a aria-label="GitHub" href="https://github.com" target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:border-primary/60 hover:bg-primary/10 hover:text-primary">
                <Github className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
          <Reveal delay={460}>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8 sm:gap-10">
              {[
                { k: "50+", v: "Projects completed" },
                { k: "20+", v: "Happy clients" },
                { k: "3+", v: "Years experience" },
              ].map((s) => (
                <div key={s.v} className="min-w-0">
                  <dt className="font-display text-3xl font-semibold text-gradient-gold sm:text-4xl">
                    {s.k}
                  </dt>
                  <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-lg [transform-style:preserve-3d] [perspective:1000px]">
            <div className="absolute inset-0 -rotate-3 rounded-[2.5rem] bg-primary/40 blur-2xl" />
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/10 shadow-elegant transition-transform duration-500 hover:[transform:rotateY(-6deg)_rotateX(4deg)]">
              <img
                src={profileAsset.url}
                alt="Chris Ogbonnaya — portrait"
                width={1600}
                height={2000}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            </div>
            <div className="absolute -left-4 top-10 animate-float glass-dark rounded-2xl px-4 py-3 shadow-soft sm:-left-8">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Based in
              </div>
              <div className="mt-1 font-display text-lg font-semibold text-foreground">
                Lagos, Nigeria
              </div>
            </div>
            <div className="absolute -right-2 bottom-16 glass-dark rounded-2xl px-4 py-3 shadow-soft sm:-right-6">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Certified
                  </div>
                  <div className="text-sm font-medium">UI/UX · Frontend · Web</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* scroll indicator */}
      <div className="mt-16 flex justify-center">
        <a href="#about" aria-label="Scroll" className="group inline-flex flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <MouseIcon className="h-5 w-5 animate-bounce" />
          Scroll
        </a>
      </div>
    </section>
  );
}
