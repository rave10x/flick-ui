"use client";

import { Dashboard } from "./dashboard";
import { Magnetic, PillLink, Reveal } from "./fx";

const BRANDS = [
  "Northfield",
  "Lumen&Co",
  "Harbor",
  "Quill",
  "Basalt",
  "Verdant",
  "Kiln",
  "Sable",
  "Orchard",
  "Parallel",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[68px]">
      <div className="mx-auto grid max-w-[1240px] gap-14 px-5 pb-20 pt-16 md:px-8 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:pt-24">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-80" />
                <span className="relative inline-flex size-2 rounded-full bg-signal ring-1 ring-foreground/20" />
              </span>
              Ecommerce & SaaS marketing
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 text-balance tm-display text-[clamp(2.6rem,6.8vw,5.7rem)] leading-[1.04]">
              Know what
              <br /> <span className="tm-hl">drives sales.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              We connect search, paid social and email to your checkout data. See which campaigns bring customers
              back and where to spend next.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <PillLink href="#contact" variant="accent">
                  Get a free audit
                </PillLink>
              </Magnetic>
              <PillLink href="#work" variant="ghost">
                See our work
              </PillLink>
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <div className="mt-10 flex items-center gap-4">
              <svg aria-hidden viewBox="0 0 96 44" className="h-12 w-24">
                <path d="M1 42L18 25L35 31L49 11L63 21L93 2V44H1Z" fill="var(--signal)" />
                <path d="M1 42L18 25L35 31L49 11L63 21L93 2" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
              <p className="text-sm leading-snug text-muted-foreground">
                <b className="text-foreground">120+ brands</b> grown since 2017.
                <br />
                Average <b className="text-foreground">4.2× ROAS</b> in the first 90 days.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2} y={30}>
          <Dashboard />
        </Reveal>
      </div>

      <div className="tm-marquee-wrap border-y border-border bg-surface py-5">
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="tm-marquee flex w-max gap-14 pr-14">
            {[...BRANDS, ...BRANDS].map((b, i) => (
              <span
                key={i}
                className="text-2xl font-semibold tracking-tight text-foreground/50 transition-colors hover:text-foreground"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
