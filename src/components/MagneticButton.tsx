import { useRef, type ReactNode, type MouseEvent } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  strength?: number;
  target?: string;
  rel?: string;
};

export function MagneticButton({
  children,
  href,
  onClick,
  className = "",
  strength = 0.35,
  target,
  rel,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  const move = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
  };
  const leave = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0,0)";
  };
  const ripple = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const span = document.createElement("span");
    const size = Math.max(r.width, r.height);
    span.style.cssText = `position:absolute;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px;width:${size}px;height:${size}px;border-radius:9999px;background:radial-gradient(circle,rgba(255,255,255,0.55),transparent 60%);pointer-events:none;transform:scale(0);opacity:1;transition:transform 600ms cubic-bezier(.22,1,.36,1),opacity 700ms ease;`;
    el.appendChild(span);
    requestAnimationFrame(() => {
      span.style.transform = "scale(2.4)";
      span.style.opacity = "0";
    });
    setTimeout(() => span.remove(), 750);
  };

  const cls = `relative inline-flex items-center gap-2 overflow-hidden transition-transform duration-300 ease-out will-change-transform ${className}`;

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onMouseMove={move}
        onMouseLeave={leave}
        onMouseDown={ripple}
        className={cls}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onMouseMove={move}
      onMouseLeave={leave}
      onMouseDown={ripple}
      onClick={onClick}
      className={cls}
    >
      {children}
    </button>
  );
}
