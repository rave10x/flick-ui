"use client";

import { motion } from "motion/react";
import { CountUp, Reveal, Spotlight } from "./fx";

const STATS = [
  { value: 4.2, suffix: "×", decimals: 1, label: "Average return on ad spend", path: "M0 44 C20 40 30 30 50 32 S80 18 100 20 S130 8 160 4", note: "first 90 days" },
  { value: 62, suffix: "%", decimals: 0, label: "Lower cost per acquisition", path: "M0 6 C25 10 35 24 60 26 S95 38 120 40 S145 44 160 46", note: "median across clients" },
  { value: 120, suffix: "+", decimals: 0, label: "Brands grown since 2017", path: "M0 46 C30 44 40 36 70 30 S110 16 135 12 S150 6 160 4", note: "across 14 countries" },
  { value: 38, prefix: "$", suffix: "M", decimals: 0, label: "Revenue attributed in 2025", path: "M0 48 C20 46 40 42 60 34 S100 22 125 12 S150 4 160 2", note: "tracked in your own analytics" },
];

function Spark({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 160 52" className="h-14 w-full overflow-visible" aria-hidden>
      <motion.path
        d={d}
        fill="none"
        stroke="var(--foreground)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

export function Results() {
  return (
    <section id="results" className="mx-auto max-w-[1240px] px-5 py-24 md:px-8">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">Results</p>
        <h2 className="mt-4 max-w-3xl tm-display text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.06] tracking-tight">
          What clients see in their <span className="tm-hl">first 90 days</span>
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.07}>
            <Spotlight className="h-full rounded-3xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1">
              <p className="tm-display text-[4.2rem] leading-none tracking-tight">
                <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
              </p>
              <p className="mt-3 text-[15px] font-medium">{s.label}</p>
              <p className="text-sm text-muted-foreground">{s.note}</p>
              <div className="mt-5"><Spark d={s.path} /></div>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
