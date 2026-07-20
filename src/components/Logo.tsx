export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative grid h-9 w-9 shrink-0 place-items-center">
        <svg viewBox="0 0 40 40" fill="none" className="h-full w-full">
          <defs>
            <linearGradient id="lg-bv" x1="0" y1="0" x2="40" y2="40">
              <stop offset="0%" stopColor="oklch(0.58 0.22 262)" />
              <stop offset="100%" stopColor="oklch(0.42 0.24 264)" />
            </linearGradient>
          </defs>
          <rect width="40" height="40" rx="10" fill="url(#lg-bv)" />
          <path d="M11 11 L11 29 L20 29 L24 25 L20 21 L24 17 L20 13 Z" stroke="white" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
          <path d="M22 11 L29 29" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
      <span className="font-display text-lg font-semibold tracking-tight text-foreground">
        Brand<span className="text-gradient-gold">Vergent</span>
      </span>
    </div>
  );
}
