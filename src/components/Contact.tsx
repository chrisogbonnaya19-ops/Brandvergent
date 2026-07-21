import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight, Mail, MapPin, Phone, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { Reveal } from "./Reveal";

export function Contact() {
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Thanks — I'll reply within 24 hours.");
    }, 900);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
              Contact
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-6xl">
              Let's build something
              <span className="text-gradient-gold"> amazing together.</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Have a project in mind? Let's discuss how I can help bring your ideas to
              life.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="space-y-4">
            <ContactCard icon={Phone} label="WhatsApp / Phone" value="+234 703 850 7937" href="https://wa.me/2347038507937" />
            <ContactCard icon={Mail} label="Email" value="chrisogbonnaya26@gmail.com" href="mailto:chrisogbonnaya26@gmail.com" />
            <ContactCard icon={MapPin} label="Location" value="316 Murtala Muhammed Way, Yaba, Lagos, Nigeria" />
            <ContactCard icon={Instagram} label="Instagram" value="@ogbonnaya_onyekachi_chris" href="https://instagram.com/ogbonnaya_onyekachi_chris" />
            <ContactCard icon={Linkedin} label="LinkedIn" value="Ogbonnaya Chris" href="https://www.linkedin.com/in/ogbonnaya-chris" />

            <div className="overflow-hidden rounded-3xl border border-white/10">
              <iframe
                title="Location — 316 Murtala Muhammed Way, Yaba, Lagos, Nigeria"
                src="https://www.google.com/maps?q=316%20Murtala%20Muhammed%20Way%2C%20Yaba%2C%20Lagos%2C%20Nigeria&output=embed"
                loading="lazy"
                className="h-52 w-full grayscale-[0.4]"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={onSubmit}
              className="grid grid-cols-1 gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:p-8 md:grid-cols-2"
            >
              <Field label="Full name" name="name" placeholder="Your full name" />
              <Field label="Email address" name="email" type="email" placeholder="you@company.com" />
              <div>
                <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Project type
                </label>
                <select
                  name="projectType"
                  required
                  defaultValue=""
                  className="mt-2 w-full rounded-full border border-white/10 bg-background px-5 py-3 text-sm text-foreground outline-none transition focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
                >
                  <option value="" disabled>Select a type…</option>
                  <option>UI/UX Design</option>
                  <option>Web Design</option>
                  <option>Frontend Development</option>
                  <option>Backend Development</option>
                  <option>Branding</option>
                  <option>Graphic Design</option>
                  <option>Full product build</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Budget (USD)
                </label>
                <select
                  name="budget"
                  defaultValue=""
                  className="mt-2 w-full rounded-full border border-white/10 bg-background px-5 py-3 text-sm text-foreground outline-none transition focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
                >
                  <option value="" disabled>Select a range…</option>
                  <option>Under $1,000</option>
                  <option>$1,000 – $3,000</option>
                  <option>$3,000 – $8,000</option>
                  <option>$8,000+</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your goals, timeline, and where you'd like to go."
                  className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-background px-4 py-3 text-sm outline-none transition focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="md:col-span-2 flex flex-wrap gap-3">
                <button
                  disabled={loading}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-0.5 hover:shadow-gold disabled:opacity-60"
                >
                  {loading ? "Sending…" : "Send message"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <a
                  href="https://wa.me/2347038507937"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-4 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      {/* Floating WhatsApp button */}
      <a
        href="https://wa.me/2347038507937"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-elegant transition-transform hover:scale-110"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </section>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-start gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur transition hover:border-primary/40">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="mt-1 break-words font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="block">
      {inner}
    </a>
  ) : (
    inner
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="mt-2 w-full rounded-full border border-white/10 bg-background px-5 py-3 text-sm text-foreground outline-none transition focus:border-primary/40 focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
