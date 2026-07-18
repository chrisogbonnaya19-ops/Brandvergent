import { Button } from "./Button";

export function HeroSection() {
  return (
    <section className="mx-auto max-w-[440px] px-6 pt-12 md:pt-16 text-left">
      <div className="animate-fade-in-up font-serif-display text-[32px] md:text-[40px] lg:text-[44px] font-semibold text-[#051A24] tracking-tight mb-4" style={{ animationDelay: "0.1s" }}>
        Viktor Oddy
      </div>
      <p className="animate-fade-in-up font-mono text-xs md:text-sm text-[#051A24] mb-2" style={{ animationDelay: "0.2s" }}>
        The creative studio of Viktor Oddy
      </p>
      <h1 className="animate-fade-in-up text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight whitespace-nowrap" style={{ animationDelay: "0.3s" }}>
        Build the <span className="font-serif-display">next wave,</span>
        <br />
        the <span className="font-serif-display">bold way.</span>
      </h1>
      <div className="animate-fade-in-up flex flex-col gap-6 text-sm md:text-base text-[#051A24] leading-relaxed mt-5 md:mt-6" style={{ animationDelay: "0.4s" }}>
        <p>I spent seven years at Apple crafting products used by over a billion people. I founded Vortex Studio to bring that same level of thinking to innovators shaping what comes next.</p>
        <p>The studio is deliberately small. I guide the creative vision on every project, backed by a veteran design crew that moves fast without cutting corners.</p>
        <p>Projects start at $5,000 per month.</p>
      </div>
      <div className="animate-fade-in-up flex flex-col sm:flex-row gap-3 md:gap-4 mt-5 md:mt-6" style={{ animationDelay: "0.5s" }}>
        <Button variant="primary" href="#contact">Start a chat</Button>
        <Button variant="secondary" href="#projects">View projects</Button>
      </div>
    </section>
  );
}
