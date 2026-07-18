import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              A premium technology studio building brands, products, and growth systems
              for the world's most ambitious teams.
            </p>
          </div>
          <FooterCol
            title="Studio"
            links={[
              { href: "#services", label: "Services" },
              { href: "#work", label: "Work" },
              { href: "#certificates", label: "Certificates" },
              { href: "#about", label: "About" },
            ]}
          />
          <FooterCol
            title="Contact"
            links={[
              { href: "mailto:chrisogbonnaya26@gmail.com", label: "chrisogbonnaya26@gmail.com" },
              { href: "#contact", label: "Start a project" },
            ]}
          />
          <FooterCol
            title="Social"
            links={[
              { href: "#", label: "LinkedIn" },
              { href: "#", label: "Instagram" },
              { href: "#", label: "Dribbble" },
              { href: "#", label: "X / Twitter" },
            ]}
          />
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} BrandVergent. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
            Currently accepting Q3 partnerships
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
        {title}
      </div>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="text-sm text-muted-foreground transition hover:text-foreground"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
