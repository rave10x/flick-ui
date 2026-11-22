"use client";

import { Clock, MapPin, Plus, Train } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button, Magnetic, Reveal, SectionHead } from "./fx";
import { Logo } from "./nav";
import { DAYS, FAQ, NAV, SITE } from "./site";

const TIMES = ["Morning", "Lunchtime", "Afternoon"] as const;

function Chips<T extends string>({ label, items, value, onChange }: { label: string; items: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {items.map((it) => (
          <button key={it} type="button" aria-pressed={value === it} onClick={() => onChange(it)} className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${value === it ? "border-foreground bg-foreground text-background" : "border-border hover:bg-surface"}`}>{it}</button>
        ))}
      </div>
    </fieldset>
  );
}

function TourForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [day, setDay] = useState<(typeof DAYS)[number]>("Tue");
  const [time, setTime] = useState<(typeof TIMES)[number]>("Morning");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!name.trim()) next.name = "Please tell us your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter an email address we can reply to.";
    setErrors(next);
    if (Object.keys(next).length) return;
    const subject = encodeURIComponent(`Tour request from ${name}`);
    const body = encodeURIComponent(`Hi ${SITE.name},\n\nI'd like a tour.\nName: ${name}\nEmail: ${email}\nPreferred day: ${day}\nPreferred time: ${time}\n`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const input = "h-12 w-full rounded-xl border border-foreground/30 bg-card px-4 text-base text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus:border-foreground focus:ring-4 focus:ring-pop/60";

  return (
    <form onSubmit={submit} noValidate className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="tour-name" className="mb-2 block text-sm font-medium">Your name</label>
          <input id="tour-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "tour-name-err" : undefined} className={input} placeholder="Jordan Ellis" />
          {errors.name && <p id="tour-name-err" className="mt-2 text-sm font-medium text-foreground">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="tour-email" className="mb-2 block text-sm font-medium">Email</label>
          <input id="tour-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "tour-email-err" : undefined} className={input} placeholder="jordan@example.com" />
          {errors.email && <p id="tour-email-err" className="mt-2 text-sm font-medium text-foreground">{errors.email}</p>}
        </div>
      </div>
      <Chips label="Preferred day" items={DAYS} value={day} onChange={setDay} />
      <Chips label="Preferred time" items={TIMES} value={time} onChange={setTime} />
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <Magnetic><Button variant="dark" type="submit" className="min-w-[160px]">{sent ? "Opening your email" : "Book a tour"}</Button></Magnetic>
        <p className="text-sm text-muted-foreground">Your first day pass is on us.</p>
      </div>
    </form>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-border">
      {FAQ.map(([q, a], i) => {
        const on = open === i;
        return (
          <div key={q}>
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="group flex w-full items-center justify-between gap-4 py-5 text-left">
              <span className="cw-display text-lg transition-transform duration-300 group-hover:translate-x-1">{q}</span>
              <span className={`grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${on ? "rotate-45 border-transparent bg-pop text-pop-ink" : "border-border"}`}><Plus size={16} weight="bold" /></span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <p className="max-w-[60ch] pb-5 leading-relaxed text-muted-foreground">{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function Visit() {
  return (
    <section id="visit" className="mx-auto max-w-[1240px] px-5 py-24 md:px-8">
      <SectionHead title={<>Come and <span className="cw-mark">see it</span></>} text="Book a 20 minute tour, meet the team and try a desk. No pressure and no sales script." />
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_1fr]">
        <Reveal>
          <TourForm />
          <ul className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
            {[
              { icon: MapPin, title: "Find us", text: `${SITE.address}, ${SITE.city}` },
              { icon: Clock, title: "Hours", text: SITE.hours },
              { icon: Train, title: "Getting here", text: SITE.transit },
            ].map((i) => (
              <li key={i.title} className="flex gap-3">
                <i.icon size={22} className="mt-0.5 shrink-0" aria-hidden />
                <span><b className="block font-semibold">{i.title}</b><span className="text-muted-foreground">{i.text}</span></span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="cw-display mb-2 text-2xl">Good questions</h3>
          <Faq />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 md:grid-cols-[1.3fr_1fr_1fr] md:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-[34ch] text-muted-foreground">{SITE.description}</p>
        </div>
        <ul className="space-y-2.5">
          {NAV.map((n) => <li key={n.href}><a href={n.href} className="text-muted-foreground transition-colors hover:text-foreground">{n.label}</a></li>)}
        </ul>
        <div className="text-muted-foreground">
          <p>{SITE.address}</p>
          <p>{SITE.city}</p>
          <a href={`mailto:${SITE.email}`} className="mt-3 inline-block text-foreground underline decoration-pop decoration-2 underline-offset-4">{SITE.email}</a>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-2 px-5 py-5 text-sm text-muted-foreground md:px-8">
          <p>© 2026 {SITE.name}. All rights reserved.</p>
          <p>Photos via Unsplash.</p>
        </div>
      </div>
    </footer>
  );
}
