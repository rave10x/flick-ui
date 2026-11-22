"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Magnetic, PillLink, Reveal } from "./fx";
import { Logo } from "./nav";

const FAQ = [
  ["How quickly will we see results?", "Most clients see their first measurable lift inside 30 days, and a clear trend by day 90. SEO and brand work compound more slowly, and we say so up front."],
  ["Do we sign a long contract?", "No. Retainers run month to month after a 90-day starter period, because we would rather earn the next month than lock you in."],
  ["Who actually does the work?", "A small senior team. You meet your strategist on day one and keep the same people throughout, with specialists pulled in as needed."],
  ["How do you report?", "A live dashboard plus a two-minute weekly summary. Every number is tied back to revenue in your own analytics, never to vanity metrics."],
  ["What budget do you recommend?", "We work best with ad budgets from $5k a month. Below that we can still help with SEO, lifecycle and creative."],
];

function FaqItem({ q, a, open, toggle }: { q: string; a: string; open: boolean; toggle: () => void }) {
  return (
    <div className="border-b border-border">
      <button type="button" onClick={toggle} aria-expanded={open} className="group flex w-full items-center justify-between gap-6 py-6 text-left">
        <span className="tm-display text-2xl tracking-tight transition-transform duration-300 group-hover:translate-x-1 md:text-3xl">{q}</span>
        <span className={`grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-300 ${open ? "rotate-45 border-signal bg-signal text-signal-ink" : "border-border"}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M12 5v14M5 12h14" /></svg>
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <p className="max-w-2xl pb-6 text-lg leading-relaxed text-muted-foreground">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto grid max-w-[1240px] gap-12 px-5 py-24 md:px-8 lg:grid-cols-[0.6fr_1fr]">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">FAQ</p>
        <h2 className="mt-4 tm-display text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.06] tracking-tight">Common <span className="tm-hl">questions</span></h2>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="border-t border-border">
          {FAQ.map(([q, a], i) => <FaqItem key={q} q={q} a={a} open={open === i} toggle={() => setOpen(open === i ? null : i)} />)}
        </div>
      </Reveal>
    </section>
  );
}

const EMAIL = "rahulwebjs@gmail.com";

export function Contact() {
  const [name, setName] = useState("");
  const [site, setSite] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Growth audit request${name ? ` — ${name}` : ""}`);
    const body = encodeURIComponent(`Hi Tidemark,\n\nI'd like a free growth audit.\nName: ${name}\nWebsite: ${site}\n`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="px-3 pb-3">
      <div className="tm-grain relative mx-auto max-w-[1240px] overflow-hidden rounded-[2.25rem] bg-deep px-6 py-20 text-deep-ink md:px-14">
        <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="tm-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[1] tracking-tight">
              Get a free <span className="tm-hl">growth audit</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-deep-ink/75">
              Share your website and we will send a written audit with the three changes most likely to grow your revenue, within three working days.
            </p>
            <p className="mt-6 text-deep-ink/70">
              Or email us directly at{" "}
              <a href={`mailto:${EMAIL}`} className="text-signal underline decoration-signal/40 underline-offset-4 transition-colors hover:decoration-signal">{EMAIL}</a>
            </p>
          </div>
          <form onSubmit={submit} className="space-y-3 rounded-[1.75rem] bg-background/10 p-6 backdrop-blur md:p-8">
            {[
              { id: "name", label: "Your name", value: name, set: setName, type: "text" },
              { id: "site", label: "Website", value: site, set: setSite, type: "text" },
            ].map((f) => (
              <label key={f.id} className="block">
                <span className="mb-1.5 block text-sm text-deep-ink/70">{f.label}</span>
                <input
                  required
                  type={f.type}
                  value={f.value}
                  onChange={(e) => f.set(e.target.value)}
                  className="w-full rounded-xl border border-deep-ink/20 bg-transparent px-4 py-3 text-deep-ink outline-none transition-all placeholder:text-deep-ink/40 focus:border-signal focus:ring-2 focus:ring-signal/30"
                />
              </label>
            ))}
            <div className="pt-3">
              <Magnetic>
                <button type="submit" className="group inline-flex items-center gap-2.5 rounded-full bg-signal px-6 py-3.5 font-medium text-signal-ink transition-transform active:scale-95">
                  {sent ? "Opening your email…" : "Request my audit"}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              </Magnetic>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-4 px-5 py-10 text-sm text-muted-foreground md:flex-row md:px-8">
      <Logo className="text-foreground" />
      <p>© 2026 Tidemark Agency. Photos via Unsplash.</p>
      <PillLink href="#top" variant="ghost">Back to top</PillLink>
    </footer>
  );
}
