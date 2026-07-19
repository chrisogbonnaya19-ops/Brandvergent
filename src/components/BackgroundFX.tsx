export function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-primary/10 blur-3xl animate-[bgfloat_18s_ease-in-out_infinite]" />
      <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-gold/15 blur-3xl animate-[bgfloat_22s_ease-in-out_infinite_reverse]" />
      <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-primary/5 blur-3xl animate-[bgfloat_26s_ease-in-out_infinite]" />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <style>{`
        @keyframes bgfloat {
          0%,100% { transform: translate3d(0,0,0) scale(1); }
          50% { transform: translate3d(30px,-40px,0) scale(1.08); }
        }
      `}</style>
    </div>
  );
}
