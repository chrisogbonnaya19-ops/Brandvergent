import { useEffect, useState } from "react";
import { Logo } from "./Logo";

export function Loader() {
  const [gone, setGone] = useState(false);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFade(true), 1100);
    const t2 = setTimeout(() => setGone(true), 1750);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-700 ${
        fade ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      </div>
      <div className="flex flex-col items-center gap-8">
        <div className="animate-[loader-in_800ms_cubic-bezier(0.22,1,0.36,1)_both]">
          <Logo />
        </div>
        <div className="relative h-px w-56 overflow-hidden bg-border">
          <div className="absolute inset-y-0 left-0 w-full origin-left animate-[loader-bar_1200ms_cubic-bezier(0.65,0,0.35,1)_both] bg-gradient-to-r from-primary via-gold to-primary" />
        </div>
        <span className="text-[10px] font-medium uppercase tracking-[0.4em] text-muted-foreground">
          Crafting experience
        </span>
      </div>
      <style>{`
        @keyframes loader-in { from { opacity: 0; transform: translateY(14px) } to { opacity:1; transform: translateY(0)} }
        @keyframes loader-bar { from { transform: scaleX(0) } to { transform: scaleX(1) } }
      `}</style>
    </div>
  );
}
