import { useEffect, useRef, useState } from "react";
import { Quote } from "lucide-react";
import { useInViewAnimation } from "@/hooks/useInViewAnimation";

export function TestimonialSection() {
  const { ref, inView } = useInViewAnimation<HTMLDivElement>();
  const imgWrapRef = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState(0);
  const visibleRef = useRef(false);

  useEffect(() => {
    const el = imgWrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (visibleRef.current = e.isIntersecting), { threshold: 0 });
    io.observe(el);
    let raf = 0;
    const onScroll = () => {
      if (!visibleRef.current) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const pct = 1 - rect.top / window.innerHeight;
        setOffset(Math.max(0, Math.min(200, pct * 200)));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} className="py-12 px-6 max-w-2xl mx-auto text-center flex flex-col items-center">
      {inView && (
        <>
          <Quote className="w-6 h-6 text-slate-900 animate-fade-in-up" style={{ animationDelay: "0.1s" }} />
          <blockquote
            className="animate-fade-in-up mt-4 text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight"
            style={{ animationDelay: "0.2s" }}
          >
            I left <span className="font-serif-display">Apple</span> to build the studio I always wanted to work with
          </blockquote>
          <div className="animate-fade-in-up italic text-sm text-[#273C46] mt-6" style={{ animationDelay: "0.3s" }}>
            Viktor Oddy
          </div>
          <div className="animate-fade-in-up mt-8 flex items-center justify-center gap-8 font-medium text-slate-900" style={{ animationDelay: "0.4s" }}>
            <span style={{ width: 80, fontSize: 24 }}>Apple</span>
            <span style={{ width: 83, fontSize: 24 }}>IDEO</span>
            <span style={{ width: 110, fontSize: 24 }}>Polygon</span>
          </div>
          <div
            ref={imgWrapRef}
            className="animate-fade-in-up mt-10 w-full max-w-xs overflow-hidden rounded-2xl shadow-lg"
            style={{ animationDelay: "0.5s" }}
          >
            <img
              src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260330_103804_7aa5494f-4d5b-432e-9dc7-20715275f143.png&w=1280&q=85"
              alt="Chris Halaska"
              className="w-full h-auto block"
              style={{ transform: `translateY(${-offset * 0.3}px)`, transition: "transform 0.05s linear" }}
            />
          </div>
        </>
      )}
    </section>
  );
}
