import { useEffect, useState } from "react";
import { X, Award, Eye } from "lucide-react";
import { Reveal } from "./Reveal";
import certUiUx from "@/assets/cert-uiux.png.asset.json";
import certFrontend from "@/assets/cert-frontend.png.asset.json";
import certWebDesign from "@/assets/cert-webdesign.png.asset.json";

const certificates = [
  {
    title: "UI / UX Design",
    issuer: "Flip to Tech · FCMB",
    duration: "6-week on-site training",
    src: certUiUx.url,
  },
  {
    title: "Software Development (Frontend)",
    issuer: "Flip to Tech · FCMB",
    duration: "12-week on-site training",
    src: certFrontend.url,
  },
  {
    title: "Web Design",
    issuer: "Flip to Tech · FCMB",
    duration: "6-week on-site training",
    src: certWebDesign.url,
  },
];

export function Certificates() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = active !== null ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section id="certificates" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
              Credentials
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              Certified craft, backed by
              <span className="text-gradient"> real training.</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Formal training across design and development — completed on-site and
              certified by Flip to Tech in partnership with FCMB.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {certificates.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="group relative block w-full overflow-hidden rounded-3xl border border-border bg-card text-left shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-elegant"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-primary/90 via-primary to-primary/80">
                  <div className="absolute inset-0 opacity-30 mix-blend-overlay [background:radial-gradient(circle_at_30%_20%,white,transparent_55%)]" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-primary-foreground">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-white/10 backdrop-blur ring-1 ring-white/20 transition-transform duration-500 group-hover:scale-110">
                      <Award className="h-6 w-6 text-gold" />
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/70">
                      Certified
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 translate-y-full bg-black/40 px-4 py-3 text-center text-xs font-medium text-white backdrop-blur transition-transform duration-500 group-hover:translate-y-0">
                    Click to view certificate
                  </div>
                </div>
                <div className="flex items-start justify-between gap-4 p-6">
                  <div className="min-w-0">
                    <div className="font-display text-lg font-semibold">{c.title}</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      {c.issuer} · {c.duration}
                    </div>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/5 text-primary transition-all duration-300 group-hover:bg-gold group-hover:text-gold-foreground">
                    <Eye className="h-4 w-4" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-fade-in"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close"
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={certificates[active].src}
            alt={`${certificates[active].title} certificate — full size`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-auto max-w-[95vw] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
