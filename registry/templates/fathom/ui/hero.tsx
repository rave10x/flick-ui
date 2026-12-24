"use client";

import { motion, useReducedMotion } from "motion/react";
import { Frame } from "./frame";

const CLIENTS = [
  { name: "Orbital", tag: "Fintech", mark: "O" },
  { name: "Lumen", tag: "Health", mark: "L" },
  { name: "Kestrel", tag: "Logistics", mark: "K" },
  { name: "Pine & Co", tag: "Retail", mark: "P" },
];

function Soundings() {
  const reduced = useReducedMotion();
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 top-0 h-[660px] w-full text-brand opacity-15 md:opacity-50 lg:opacity-100"
      viewBox="0 0 1440 660"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="depth" x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".85" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[false, true].map((right) => (
        <g key={String(right)} transform={right ? "translate(1440 0) scale(-1 1)" : undefined}>
          {Array.from({ length: 42 }, (_, i) => (
            <motion.path
              key={i}
              fill="none"
              stroke="url(#depth)"
              strokeWidth="1.6"
              d={`M-100 ${50 + i * 9} C${250 + i * 4} ${-80 + i * 8} ${-140 + i * 7} ${370 + i * 5} ${170 + i * 5} ${445 + i * 3} S${410 + i * 9} 670 680 680`}
              initial={reduced ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.3, delay: i * 0.012 }}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-clip">
      <Soundings />
      <Frame className="relative px-6 pb-20 pt-36 text-center md:pt-40">
        <h1 className="mx-auto max-w-4xl text-balance text-[clamp(2.6rem,6.8vw,5.7rem)] font-semibold leading-[1.01] tracking-[-0.065em]">
          Websites with
          <br />
          <span className="font-serif italic font-normal text-brand">a point of view.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/80">
          Fathom is a web studio for independent brands. We design the identity, build the site and stay through
          launch.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl bg-brand py-2.5 pl-5 pr-2.5 font-medium text-brand-ink shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25),0_10px_24px_-10px_var(--brand)] transition-transform hover:-translate-y-px"
          >
            Talk to Ava
            <span className="grid size-7 place-items-center rounded-lg bg-brand-ink/15 text-xs font-semibold">
              A
            </span>
          </a>
          <a
            href="#work"
            className="rounded-xl border border-border bg-card px-5 py-2.5 font-medium shadow-sm transition-colors hover:bg-surface"
          >
            Explore our work
          </a>
        </div>

        <div className="mx-auto mt-20 max-w-3xl">
          <p className="text-sm font-medium">Selected clients</p>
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
