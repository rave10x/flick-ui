"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { LiveNumber, Reveal } from "./fx";

const CHANNELS = [
  { id: "paid", label: "Paid social", roas: 3.6 },
  { id: "search", label: "Search", roas: 4.4 },
  { id: "mix", label: "Full funnel", roas: 5.2 },
] as const;

const money = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

export function Roi() {
  const [budget, setBudget] = useState(15000);
  const [channel, setChannel] = useState<(typeof CHANNELS)[number]["id"]>("mix");
  const [aov, setAov] = useState(80);
  const roas = CHANNELS.find((c) => c.id === channel)!.roas;
  const revenue = Math.round(budget * roas);
  const orders = Math.round(revenue / aov);
  const pct = ((budget - 2000) / (100000 - 2000)) * 100;

  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-24 md:px-8 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">ROI estimator</p>
          <h2 className="mt-4 tm-display text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.06] tracking-tight">
            Estimate your <span className="tm-hl">return</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            Move the sliders to see a projection based on the median results of our clients. Your free audit refines these numbers with your real data.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[2rem] border border-border bg-card p-7 shadow-[var(--shadow-soft)] md:p-9">
            <div className="flex items-baseline justify-between">
              <label htmlFor="budget" className="text-sm font-medium">Monthly ad budget</label>
              <span className="tm-display text-4xl tabular-nums">${money(budget)}</span>
            </div>
            <input
              id="budget"
              type="range"
              min={2000}
              max={100000}
              step={1000}
              value={budget}
              onChange={(e) => setBudget(+e.target.value)}
              className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:size-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-background [&::-moz-range-thumb]:bg-foreground [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-background [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:shadow-md"
              style={{ background: `linear-gradient(90deg, var(--signal) ${pct}%, var(--border) ${pct}%)` }}
            />

            <p className="mt-7 text-sm font-medium">Where we focus</p>
            <div role="radiogroup" aria-label="Channel" className="relative mt-3 grid grid-cols-3 gap-1 rounded-full bg-surface p-1">
              {CHANNELS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="radio"
                  aria-checked={channel === c.id}
                  onClick={() => setChannel(c.id)}
                  className="relative rounded-full py-2 text-sm"
                >
                  {channel === c.id && (
                    <motion.span layoutId="roi-pill" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 420, damping: 32 }} />
                  )}
                  <span className={`relative transition-colors ${channel === c.id ? "text-background" : "text-muted-foreground"}`}>{c.label}</span>
                </button>
              ))}
            </div>

            <div className="mt-7 flex items-baseline justify-between">
              <label htmlFor="aov" className="text-sm font-medium">Average order value</label>
              <span className="tabular-nums text-sm text-muted-foreground">${aov}</span>
            </div>
            <input id="aov" type="range" min={20} max={400} step={5} value={aov} onChange={(e) => setAov(+e.target.value)} className="mt-3 w-full cursor-pointer accent-[var(--foreground)]" />

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-deep p-5 text-deep-ink">
                <p className="text-xs text-deep-ink/65">Projected revenue / mo</p>
                <p className="mt-1 tm-display text-5xl leading-none"><LiveNumber value={revenue} prefix="$" /></p>
              </div>
              <div className="rounded-2xl bg-signal p-5 text-signal-ink">
                <p className="text-xs opacity-70">Orders / mo</p>
                <p className="mt-1 tm-display text-5xl leading-none"><LiveNumber value={orders} /></p>
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Estimate at {roas}× ROAS. Illustrative, not a guarantee.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
