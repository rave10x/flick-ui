"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Reveal } from "./fx";

const STEPS = [
  { n: "01", t: "Audit", d: "We dig into your analytics, ad accounts, site and competitors, and hand you a prioritised growth plan within a week.", time: "Week 1" },
  { n: "02", t: "Launch", d: "Tracking fixed, creative briefed, campaigns live. We start with the experiments most likely to move revenue.", time: "Weeks 2–3" },
  { n: "03", t: "Optimise", d: "Weekly tests, budget shifts and reporting you can read in two minutes. Winners scale, losers stop.", time: "Monthly" },
  { n: "04", t: "Scale", d: "Add channels, markets and offers once the engine is proven — with the same transparent reporting.", time: "Quarterly" },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });
  return (
    <section id="process" className="mx-auto max-w-[1240px] px-5 py-24 md:px-8">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">How an engagement works</p>
        <h2 className="mt-4 max-w-3xl tm-display text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.06] tracking-tight">
          Four stages, each with a <span className="tm-hl">clear deliverable</span>
        </h2>
      </Reveal>
      <div ref={ref} className="relative mt-16 grid gap-10 md:pl-10">
        <div aria-hidden className="absolute bottom-3 left-[11px] top-3 hidden w-px bg-border md:block">
          <motion.div className="h-full w-px origin-top bg-foreground" style={{ scaleY: fill }} />
        </div>
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.05}>
            <div className="relative grid gap-3 md:grid-cols-[120px_1fr_auto] md:items-baseline md:gap-8">
              <span className="absolute -left-10 top-3 hidden size-6 place-items-center rounded-full border-2 border-foreground bg-background md:grid">
                <span className="size-2 rounded-full bg-signal ring-1 ring-foreground/30" />
              </span>
              <p className="font-mono text-sm text-muted-foreground">{s.n}</p>
              <div>
                <h3 className="tm-display text-4xl tracking-tight md:text-5xl">{s.t}</h3>
                <p className="mt-2 max-w-xl text-lg leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
              <p className="w-fit rounded-full border border-border bg-card px-3.5 py-1.5 text-sm">{s.time}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
