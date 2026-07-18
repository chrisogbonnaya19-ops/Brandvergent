import { Reveal } from "./Reveal";
import profileAsset from "@/assets/profile.png.asset.json";

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-elegant">
            <img
              src={profileAsset.url}
              alt="Ogbonnaya Onyekachi Chris"
              width={1600}
              height={2000}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="font-display text-3xl text-white sm:text-4xl">
                Craft is the strategy.
              </div>
              <div className="mt-2 text-sm text-white/70">
                Obsession, restraint, and results — from first sketch to shipped code.
              </div>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
              About me
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              Where design, product, and
              <span className="text-gradient"> engineering converge.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 text-lg text-muted-foreground">
              I'm Ogbonnaya Onyekachi Chris — a designer and full-stack developer
              partnering with founders and teams to ship digital products that stand out
              and stand up over time.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-4 text-base text-muted-foreground">
              Formally trained in UI/UX, Web Design, and Frontend Development, I bring
              rigor, restraint, and devotion to the details other people skip.
            </p>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                { k: "End-to-end", v: "Design through deployment." },
                { k: "Certified", v: "Trained by Flip to Tech · FCMB." },
                { k: "Full-stack", v: "Brand · UI · frontend · backend." },
                { k: "Long-term", v: "Partnerships, not just projects." },
              ].map((it) => (
                <div key={it.k} className="border-l-2 border-gold pl-4">
                  <div className="font-display text-base font-semibold">{it.k}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{it.v}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
