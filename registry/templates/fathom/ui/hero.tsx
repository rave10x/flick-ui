"use client";

import { motion } from "motion/react";
import { PHOTOS } from "./photos";
import { Frame } from "./frame";

const CLIENTS = [
  { name: "Orbital", tag: "Fintech", mark: "O" },
  { name: "Lumen", tag: "Health", mark: "L" },
  { name: "Kestrel", tag: "Logistics", mark: "K" },
  { name: "Pine & Co", tag: "Retail", mark: "P" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-clip">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[460px] bg-cover bg-center opacity-90 dark:opacity-45"
        style={{
          backgroundImage: `url(${PHOTOS.hero})`,
          maskImage: "linear-gradient(to bottom, black 0%, black 35%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 35%, transparent 100%)",
        }}
      />
      <Frame className="relative px-6 pb-20 pt-40 text-center md:pt-48">
        <h1 className="mx-auto max-w-3xl text-balance text-[clamp(2.4rem,6vw,4.1rem)] font-semibold leading-[1.05] tracking-tight">
          Design-led websites that{" "}
          <span className="relative inline-block whitespace-nowrap">
            <motion.span
              aria-hidden
              className="absolute inset-0 origin-left bg-brand"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
            <span className="hl-text relative px-[0.18em]">earn trust</span>
          </span>{" "}
          in the first scroll
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/80">
          Fathom is a design and development studio. We build custom sites with clear hierarchy,
          intentional motion, and performance that holds up when real traffic shows up.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl bg-brand py-2.5 pl-5 pr-2.5 font-medium text-brand-ink shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25),0_10px_24px_-10px_var(--brand)] transition-transform hover:-translate-y-px"
          >
            Talk to Ava
            <span className="grid size-7 place-items-center rounded-lg bg-brand-ink/15 text-xs font-semibold">A</span>
          </a>
          <a
            href="#work"
            className="rounded-xl border border-border bg-card px-5 py-2.5 font-medium shadow-sm transition-colors hover:bg-surface"
          >
            Explore our work
          </a>
        </div>

        <div className="mx-auto mt-20 max-w-3xl">
          <p className="text-sm font-medium">
            Some of the teams
            <br />
            we&apos;ve worked with
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {CLIENTS.map((c) => (
              <li key={c.name} className="flex items-center gap-3 text-left">
                <span className="grid size-10 place-items-center rounded-lg border border-border bg-card font-mono text-sm font-medium shadow-sm">
                  {c.mark}
                </span>
                <span className="leading-tight">
                  <span className="block font-medium">{c.name}</span>
                  <span className="block text-sm text-muted-foreground">{c.tag}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Frame>
    </section>
  );
}
