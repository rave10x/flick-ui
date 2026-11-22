"use client";

import { CopyButton, Magnetic, PillLink, Reveal } from "./fx";
import { LocalTime } from "./nav";
import { SITE } from "./site";

export function Contact() {
  return (
    <section id="contact" className="px-3 pb-3">
      <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[2.25rem] border border-border bg-card px-6 py-20 md:px-14 md:py-28">
        <div aria-hidden className="pf-grid-bg absolute inset-0 opacity-60" />
        <Reveal className="relative">
          <p className="pf-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Contact</p>
          <h2 className="pf-display mt-4 max-w-3xl text-[clamp(2.6rem,6.4vw,5.2rem)] leading-[1]">
            Let&apos;s build something <span className="pf-mark">together</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            I take on a few projects each quarter. Send a short note about what you&apos;re making and I&apos;ll reply within two working days.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic><PillLink href={`mailto:${SITE.email}`} variant="pulse">{SITE.email}</PillLink></Magnetic>
            <CopyButton text={SITE.email} label="Copy email" />
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm">
            {SITE.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                  <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-3 px-5 py-10 text-sm text-muted-foreground sm:flex-row md:px-8">
      <p>© 2026 {SITE.name}. Photos via Unsplash.</p>
      <p className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-pulse" /> {SITE.location.split(",")[0]} · <LocalTime /></p>
      <a href="#top" className="transition-colors hover:text-foreground">Back to top ↑</a>
    </footer>
  );
}
