"use client";

import { ArrowUpRight, EnvelopeSimple, MapPin } from "@phosphor-icons/react";
import { useState } from "react";
import type { FormEvent } from "react";
import { Container, Divider, Magnetic, Reveal } from "./fx";
import { NAV, SITE } from "./site";

const KINDS = ["Prototype sprint", "Embedded", "System audit", "Not sure yet"];

export function Contact() {
  const [kind, setKind] = useState(KINDS[0]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`${kind}: ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\nName: ${f.get("name")}\nEmail: ${f.get("email")}\nInterested in: ${kind}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  };

  const field = "w-full rounded-xl border border-border bg-background px-4 py-3 text-[15px] text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-2 focus-visible:ring-spark";

  return (
    <section id="contact">
      <Divider />
      <Container className="py-20 lg:py-28">
        <div className="relative overflow-hidden rounded-3xl bg-foreground px-5 py-12 text-background md:px-10 md:py-16">
          <div aria-hidden className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(currentColor 1px, transparent 1.2px)", backgroundSize: "16px 16px" }} />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            <Reveal>
              <p className="inline-flex items-center gap-2.5 rounded-lg border border-background/20 px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.14em]">
                <span className="size-2 rounded-full bg-spark" />
                {SITE.availability}
              </p>
              <h2 className="kn-display mt-6 text-[clamp(2.3rem,5vw,4rem)] leading-[1.03] text-balance">Have an interaction that is <span className="text-spark">hard to get right?</span></h2>
              <p className="mt-5 max-w-[46ch] text-lg leading-relaxed opacity-75">Tell me what you are building and where it feels off. You will hear back from me, not a form, within a working day.</p>
              <ul className="mt-8 grid gap-3 text-[15px]">
                <li><a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-3 font-medium underline-offset-4 hover:underline"><span className="grid size-10 place-items-center rounded-lg border border-background/20"><EnvelopeSimple size={18} /></span>{SITE.email}</a></li>
                <li className="inline-flex items-center gap-3 opacity-75"><span className="grid size-10 place-items-center rounded-lg border border-background/20"><MapPin size={18} /></span>{SITE.location}</li>
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <form onSubmit={submit} className="rounded-2xl bg-card p-5 text-foreground shadow-[var(--shadow-soft)] sm:p-6">
                <fieldset>
                  <legend className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">What are you after?</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {KINDS.map((k) => (
                      <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${kind === k ? "border-foreground bg-foreground text-background" : "border-border hover:bg-surface"}`}>{k}</button>
                    ))}
                  </div>
                </fieldset>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-sm font-medium">Name<input name="name" required autoComplete="name" placeholder="Your name" className={field} /></label>
                  <label className="grid gap-1.5 text-sm font-medium">Email<input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} /></label>
                </div>
                <label className="mt-3 grid gap-1.5 text-sm font-medium">What should I know?<textarea name="message" required rows={4} placeholder="A sentence or two about the product and the part giving you trouble." className={`${field} resize-none`} /></label>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-muted-foreground">Opens your email app, message ready to send.</p>
                  <Magnetic>
                    <button type="submit" className="inline-flex h-11 items-center gap-2 rounded-xl bg-spark px-5 font-semibold text-spark-ink shadow-[inset_0_0_0_1px_rgb(255_255_255/0.22)] transition-transform hover:-translate-y-px active:scale-[0.98]">Send message <ArrowUpRight size={16} weight="bold" /></button>
                  </Magnetic>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Footer with a giant wordmark cropped at the bottom edge. */
export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <Divider />
      <Container className="flex flex-col items-start justify-between gap-6 pb-8 pt-10 md:flex-row md:items-center">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {NAV.filter((n) => n.id !== "top").map((l) => <a key={l.href} href={l.href} className="transition-colors hover:text-foreground">{l.label}</a>)}
          <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-foreground">Email</a>
        </nav>
        <p className="text-sm text-muted-foreground">© 2026 {SITE.name}. Photos via Unsplash.</p>
      </Container>
      <p aria-hidden className="kn-display pointer-events-none -mb-[0.12em] select-none whitespace-nowrap text-center text-[clamp(7rem,30vw,26rem)] leading-[0.8] text-foreground/[0.05]">{SITE.name}</p>
      <div className="h-24 sm:h-16" aria-hidden />
    </footer>
  );
}
