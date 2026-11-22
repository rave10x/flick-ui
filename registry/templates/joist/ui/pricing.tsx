"use client";

import { ArrowUpRight, Check } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useState } from "react";
import { Button, LiveNumber, Reveal, SectionHead } from "./fx";
import { PLANS } from "./site";

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  const price = (n: number) => (yearly ? Math.round(n * 0.85) : n);
  const f = PLANS.featured;

  return (
    <section id="pricing" className="bg-surface">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead title={<>Pricing that <span className="cw-mark">stays simple</span></>} text="No setup fees and no long contracts. Cancel any time with 30 days notice." />
          <div role="group" aria-label="Billing" className="relative inline-grid grid-cols-2 gap-1 rounded-full border border-border bg-card p-1 text-sm">
            {[false, true].map((y) => (
              <button key={String(y)} type="button" aria-pressed={yearly === y} onClick={() => setYearly(y)} className="relative rounded-full px-5 py-2 font-medium">
                {yearly === y && <motion.span layoutId="price-pill" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                <span className={`relative ${yearly === y ? "text-background" : "text-muted-foreground"}`}>{y ? "Yearly, save 15%" : "Monthly"}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1.05fr_1fr]">
          <Reveal>
            <article className="flex h-full flex-col rounded-3xl bg-foreground p-8 text-background shadow-[var(--shadow-soft)]">
              <span className="w-fit rounded-full bg-pop px-3 py-1 text-sm font-semibold text-pop-ink">Most popular</span>
              <h3 className="cw-display mt-5 text-3xl">{f.name}</h3>
              <p className="mt-1 text-background/70">{f.blurb}</p>
              <p className="cw-display mt-7 text-7xl leading-none"><LiveNumber value={price(f.monthly)} prefix="$" /><span className="ml-2 text-lg font-normal text-background/65">a month</span></p>
              <ul className="mt-8 flex-1 space-y-3">
                {f.items.map((it) => (
                  <li key={it} className="flex items-center gap-3">
                    <span className="grid size-6 place-items-center rounded-full bg-pop text-pop-ink"><Check size={14} weight="bold" /></span>
                    {it}
                  </li>
                ))}
              </ul>
              <Button href="#visit" className="mt-8 w-full sm:w-fit">Book a tour</Button>
            </article>
          </Reveal>

          <div className="grid gap-4">
            {PLANS.rows.map((r, i) => {
              const monthly = r.unit === "month";
              return (
                <Reveal key={r.name} delay={i * 0.07}>
                  <a href="#visit" aria-label={`Book a tour for ${r.name}`} className="group flex h-full items-center justify-between gap-4 rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/40">
                    <div>
                      <h3 className="cw-display text-2xl">{r.name}</h3>
                      <p className="mt-1 text-muted-foreground">{r.blurb}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="cw-display text-right text-3xl leading-none">
                        <LiveNumber value={monthly ? price(r.price) : r.price} prefix="$" />
                        <span className="block text-sm font-normal text-muted-foreground">a {r.unit}</span>
                      </p>
                      <span className="grid size-10 place-items-center rounded-full border border-border transition-colors group-hover:bg-pop group-hover:text-pop-ink"><ArrowUpRight size={18} /></span>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
