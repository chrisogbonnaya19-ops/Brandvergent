import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useInViewAnimation } from "@/hooks/useInViewAnimation";

const testimonials = [
  {
    quote: "With very little guidance the team delivered designs that were consistently spot on. Every detail felt considered.",
    name: "Marcus Anderson",
    role: "CEO, Data.storage",
    avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    quote: "Viktor led the creation of our best fundraising deck to date. We closed the round two weeks after handing it to investors.",
    name: "alexwu",
    role: "Founder, Nexgate",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    quote: "Working with Viktor transformed our product vision. The clarity and craft we got back was unmatched.",
    name: "James Mitchell",
    role: "VP Product, LaunchPad",
    avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    quote: "The design quality exceeded our expectations at every turn. A rare combination of taste, speed, and rigor.",
    name: "Rachel Foster",
    role: "Co-founder, Nexus Labs",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    quote: "Incredible work from start to finish. They set a new bar for the design partners we hire.",
    name: "David Zhang",
    role: "Head of Design, Paradigm Labs",
    avatar: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
];

const tripled = [...testimonials, ...testimonials, ...testimonials];
const CARD_W = 427.5;
const GAP = 24;

export function TestimonialCarousel() {
  const { ref, inView } = useInViewAnimation<HTMLElement>();
  const [index, setIndex] = useState(testimonials.length);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => setIndex((i) => i + 1), 3000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused]);

  const translate = -(index * (CARD_W + GAP));

  return (
    <section ref={ref} className="w-full py-20 overflow-hidden">
      <div className="md:max-w-4xl md:ml-auto px-6 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <h2
          className={`${inView ? "animate-fade-in-up" : "opacity-0"} text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight`}
          style={{ animationDelay: "0.1s" }}
        >
          What <span className="font-serif-display">builders</span> say
        </h2>
        <div
          className={`${inView ? "animate-fade-in-up" : "opacity-0"} flex items-center gap-3`}
          style={{ animationDelay: "0.2s" }}
        >
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-black text-black" />
            ))}
          </div>
          <span className="text-sm text-[#051A24]">Clutch 5/5</span>
        </div>
      </div>

      <div
        className="mt-10 px-6"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="overflow-hidden">
          <div
            className="flex gap-6"
            style={{
              transform: `translateX(${translate}px)`,
              transition: "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            {tripled.map((t, i) => (
              <article
                key={i}
                className="shrink-0 bg-white rounded-[32px] md:rounded-[40px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] px-6 md:pl-10 md:pr-24 py-8"
                style={{ width: `min(${CARD_W}px, calc(100vw - 48px))` }}
              >
                <svg width="28" height="22" viewBox="0 0 28 22" fill="none" className="text-[#0D212C]">
                  <path d="M0 22V13.2C0 8.8 1.1 5.4 3.3 3C5.5 0.6 8.6 -0.4 12.7 0.2L11.9 4.9C9.7 4.9 8 5.5 6.8 6.7C5.6 7.9 5 9.5 5 11.5H10.5V22H0ZM17.5 22V13.2C17.5 8.8 18.6 5.4 20.8 3C23 0.6 26.1 -0.4 30.2 0.2L29.4 4.9C27.2 4.9 25.5 5.5 24.3 6.7C23.1 7.9 22.5 9.5 22.5 11.5H28V22H17.5Z" fill="currentColor"/>
                </svg>
                <p className="mt-6 text-base text-[#0D212C] leading-relaxed">{t.quote}</p>
                <div className="mt-8 flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-sm text-[#051A24]">{t.name}</div>
                    <div className="text-xs text-[#273C46]">→ {t.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 flex gap-3 md:max-w-4xl md:ml-auto justify-end">
          <button
            aria-label="Previous"
            onClick={() => setIndex((i) => i - 1)}
            className="w-12 h-12 rounded-full border border-[#0D212C]/20 grid place-items-center hover:bg-[#0D212C]/5 transition"
          >
            <ChevronLeft className="w-5 h-5 text-[#0D212C]" />
          </button>
          <button
            aria-label="Next"
            onClick={() => setIndex((i) => i + 1)}
            className="w-12 h-12 rounded-full border border-[#0D212C]/20 grid place-items-center hover:bg-[#0D212C]/5 transition"
          >
            <ChevronRight className="w-5 h-5 text-[#0D212C]" />
          </button>
        </div>
      </div>
    </section>
  );
}
