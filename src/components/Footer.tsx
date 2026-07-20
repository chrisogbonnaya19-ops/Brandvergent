import { ArrowUp, Github, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";

const nav = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Portfolio" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Chris Ogbonnaya — Web Designer, UI/UX Designer, Graphic Designer, Front-End
              & Back-End Developer based in Lagos, Nigeria.
            </p>
            <div className="mt-5 flex gap-2">
              <IconLink href="https://wa.me/2348062840158" label="WhatsApp"><MessageCircle className="h-4 w-4" /></IconLink>
              <IconLink href="https://instagram.com/ogbonnaya_onyekachi_chris" label="Instagram"><Instagram className="h-4 w-4" /></IconLink>
              <IconLink href="https://www.linkedin.com/in/ogbonnaya-chris" label="LinkedIn"><Linkedin className="h-4 w-4" /></IconLink>
              <IconLink href="https://github.com" label="GitHub"><Github className="h-4 w-4" /></IconLink>
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Quick links</div>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-muted-foreground transition hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Contact</div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>316 Murtala Muhammed Way, Yaba, Lagos</li>
              <li><a href="tel:+2348062840158" className="hover:text-foreground">+234 806 284 0158</a></li>
              <li><a href="mailto:chrisogbonnaya26@gmail.com" className="hover:text-foreground break-all">chrisogbonnaya26@gmail.com</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} Chris Ogbonnaya · BrandVergent — Web Design · UI/UX ·
            Graphic Design · Front-End · Back-End Development
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-foreground transition hover:border-primary/40 hover:text-primary"
          >
            Back to top
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-foreground/80 transition hover:border-primary/40 hover:text-primary"
    >
      {children}
    </a>
  );
}
