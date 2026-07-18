export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative grid h-9 w-9 shrink-0 place-items-center">
        <svg viewBox="0 0 40 40" fill="none" className="h-full w-full">
          <defs>
            <linearGradient id="lg-bv" x1="0" y1="0" x2="40" y2="40">
              <stop offset="0%" stopColor="oklch(0.28 0.07 255)" />
              <stop offset="100%" stopColor="oklch(0.4 0.09 262)" />
            </linearGradient>
            <linearGradient id="lg-bv-g" x1="0" y1="0" x2="40" y2="40">
              <stop offset="0%" stopColor="oklch(0.82 0.14 82)" />
              <stop offset="100%" stopColor="oklch(0.7 0.14 68)" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="10" fill="url(#lg-bv)" />
          <path d="M11 11 L11 29 L20 29 L24 25 L20 21 L24 17 L20 13 Z" stroke="url(#lg-bv-g)" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
          <path d="M22 11 L29 29" stroke="url(#lg-bv-g)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
      <span className="font-display text-lg font-semibold tracking-tight">
        Brand<span className="text-gradient-gold">Vergent</span>
      </span>
    </div>
  );
}
