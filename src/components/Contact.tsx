import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { Reveal } from "./Reveal";

export function Contact() {
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Thanks — we'll be in touch within 24 hours.");
    }, 900);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
              Start a conversation
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-6xl">
              Let's build something
              <span className="text-gradient"> unforgettable.</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Tell us about your ambition. We reply personally within one business day.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="space-y-6">
            <div className="rounded-3xl border border-border bg-card p-6">
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary/5 text-primary">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Email
                  </div>
                  <a href="mailto:chrisogbonnaya26@gmail.com" className="mt-1 block font-medium break-all">
                    chrisogbonnaya26@gmail.com
                  </a>
                </div>
              </div>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=316+Murtala+Muhammed+Way"
              target="_blank"
              rel="noreferrer"
              className="block rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-soft"
            >
              <div className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary/5 text-primary">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Location
                  </div>
                  <div className="mt-1 font-medium">316 Murtala Muhammed Way</div>
                  <div className="text-sm text-gold">Open in Google Maps →</div>
                </div>
              </div>
            </a>
            <div className="rounded-3xl bg-primary p-6 text-primary-foreground shadow-elegant">
              <div className="font-display text-xl">Available for Q3 engagements</div>
              <p className="mt-2 text-sm text-primary-foreground/70">
                I take on a limited number of partnerships each quarter to protect the
                standard of craft.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={onSubmit}
              className="grid grid-cols-1 gap-4 rounded-3xl border border-border bg-card p-6 sm:p-8 md:grid-cols-2"
            >
              <Field label="Full name" name="name" placeholder="Your full name" />
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="you@company.com"
              />
              <div className="md:col-span-2">
                <Field label="Company / Project" name="company" placeholder="Company or project name" />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Project details
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us about your goals, timeline, and where you'd like to go."
                  className="mt-2 w-full resize-none rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary/40 focus:ring-2 focus:ring-primary/10"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  disabled={loading}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-0.5 hover:shadow-gold disabled:opacity-60 sm:w-auto"
                >
                  {loading ? "Sending…" : "Send inquiry"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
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
        required={name !== "company" && name !== "budget"}
        placeholder={placeholder}
        className="mt-2 w-full rounded-full border border-border bg-background px-5 py-3 text-sm outline-none transition focus:border-primary/40 focus:ring-2 focus:ring-primary/10"
      />
    </div>
  );
}
