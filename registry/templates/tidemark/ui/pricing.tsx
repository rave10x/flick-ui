"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { LiveNumber, PillLink, Reveal, Spotlight } from "./fx";

const PLANS = [
  { name: "Launch", monthly: 3500, blurb: "For brands finding their first reliable channel.", items: ["1 paid channel", "Monthly strategy call", "Weekly dashboard", "Creative: 4 assets / mo"], featured: false },
  { name: "Growth", monthly: 7500, blurb: "For teams ready to scale across the funnel.", items: ["Up to 3 channels", "SEO & lifecycle included", "Weekly strategy call", "Creative: 12 assets / mo", "Dedicated strategist"], featured: true },
  { name: "Partner", monthly: 15000, blurb: "Your embedded growth team, all channels.", items: ["Every channel", "Custom reporting & BI", "Slack channel with the team", "Unlimited creative sprints", "Quarterly onsite"], featured: false },
];

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="pricing" className="mx-auto max-w-[1240px] px-5 py-24 md:px-8">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">Pricing</p>
            <h2 className="mt-4 max-w-2xl tm-display text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.06] tracking-tight">
              Straightforward <span className="tm-hl">monthly plans</span>
            </h2>
          </div>
          <div role="group" aria-label="Billing" className="relative inline-grid grid-cols-2 gap-1 rounded-full border border-border bg-card p-1 text-sm">
            {[false, true].map((y) => (
              <button key={String(y)} type="button" aria-pressed={yearly === y} onClick={() => setYearly(y)} className="relative rounded-full px-5 py-2">
                {yearly === y && <motion.span layoutId="bill-pill" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                <span className={`relative ${yearly === y ? "text-background" : "text-muted-foreground"}`}>
                  {y ? "Yearly" : "Monthly"}
                  {y && <span className="ml-1.5 rounded-full bg-signal px-1.5 py-0.5 text-[10px] font-medium text-signal-ink">−15%</span>}
                </span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <Spotlight className={`flex h-full flex-col rounded-[1.75rem] p-8 ${p.featured ? "bg-foreground text-background" : "border border-border bg-card"}`}>
              <div className="flex items-center justify-between">
                <h3 className="tm-display text-3xl tracking-tight">{p.name}</h3>
                {p.featured && <span className="rounded-full bg-signal px-3 py-1 text-xs font-medium text-signal-ink">Most popular</span>}
              </div>
              <p className={`mt-1 ${p.featured ? "text-background/65" : "text-muted-foreground"}`}>{p.blurb}</p>
              <p className="mt-7 tm-display text-6xl leading-none tracking-tight">
                <LiveNumber value={yearly ? Math.round(p.monthly * 0.85) : p.monthly} prefix="$" />
                <span className={`ml-1 font-sans text-base ${p.featured ? "text-background/60" : "text-muted-foreground"}`}>/mo</span>
              </p>
              <ul className="mt-7 flex-1 space-y-3">
                {p.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 text-[15px]">
                    <span className={`grid size-5 place-items-center rounded-full ${p.featured ? "bg-signal text-signal-ink" : "bg-signal text-signal-ink"}`}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12l5 5 9-10" /></svg>
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <PillLink href="#contact" variant={p.featured ? "accent" : "solid"}>Start with {p.name}</PillLink>
              </div>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
