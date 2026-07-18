import { useRef, useState, useEffect } from "react";
import { Button } from "./Button";
import { marqueeImages } from "./Marquee";

type Trail = { id: number; x: number; y: number; img: string; rot: number; born: number };

export function PartnerSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [trails, setTrails] = useState<Trail[]>([]);
  const lastSpawn = useRef(0);
  const idRef = useRef(0);

  const onMove = (e: React.MouseEvent) => {
    const now = performance.now();
    if (now - lastSpawn.current < 80) return;
    lastSpawn.current = now;
    const rect = ref.current!.getBoundingClientRect();
    const t: Trail = {
      id: ++idRef.current,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      img: marqueeImages[Math.floor(Math.random() * marqueeImages.length)],
      rot: Math.random() * 20 - 10,
      born: now,
    };
    setTrails((cur) => [...cur, t]);
  };

  useEffect(() => {
    const iv = setInterval(() => {
      const now = performance.now();
      setTrails((cur) => cur.filter((t) => now - t.born < 1000));
    }, 200);
    return () => clearInterval(iv);
  }, []);

  return (
    <section className="w-full py-12 px-6">
      <div
        ref={ref}
        onMouseMove={onMove}
        className="relative overflow-hidden max-w-7xl mx-auto py-48 rounded-[40px] shadow-[0_4px_30px_rgba(0,0,0,0.06)] bg-white"
      >
        {trails.map((t) => {
          const age = (performance.now() - t.born) / 1000;
          const opacity = Math.max(0, 1 - age);
          const scale = 1 - age * 0.4;
          return (
            <img
              key={t.id}
              src={t.img}
              alt=""
              className="pointer-events-none absolute w-40 h-28 object-cover rounded-lg shadow-lg"
              style={{
                left: t.x - 80,
                top: t.y - 56,
                opacity,
                transform: `rotate(${t.rot}deg) scale(${scale})`,
                transition: "opacity 200ms linear, transform 200ms linear",
              }}
            />
          );
        })}
        <div className="relative text-center">
          <h2 className="font-serif-display text-[48px] md:text-[64px] lg:text-[80px] text-[#0D212C] mb-12">
            Partner with us
          </h2>
          <div className="flex justify-center">
            <Button variant="primary" href="#contact" className="!pl-2">
              <img
                src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200"
                alt=""
                className="w-10 h-10 rounded-full object-cover"
              />
              Start chat with Viktor
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
