"use client";

import { Check } from "@phosphor-icons/react";
import { Button, Container, Divider, Marker, Reveal, SectionHead } from "./fx";
import { PLANS } from "./site";

export function Plans() {
  return (
    <section id="plans">
      <Divider />
      <Container className="py-20 lg:py-28">
        <SectionHead n="04" label="Ways to work" title={<>Fixed scope, <Marker>fixed price</Marker></>} text="Pick the shape that fits. If none of them do, tell me what you are trying to ship and I will suggest one." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.07}>
              <article className={`flex h-full flex-col rounded-3xl p-6 md:p-7 ${p.featured ? "bg-foreground text-background shadow-[var(--shadow-soft)]" : "border border-border bg-surface"}`}>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[12px] uppercase tracking-[0.16em] opacity-70">{p.name}</p>
                  {p.featured && <span className="rounded-md bg-spark px-2 py-0.5 font-mono text-[11px] font-semibold text-spark-ink">Most chosen</span>}
                </div>
                <p className="kn-display mt-5 text-5xl">{p.price}</p>
                <p className="mt-1 font-mono text-xs opacity-60">{p.unit}</p>
                <p className="mt-5 opacity-80">{p.blurb}</p>
                <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-[15px]">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5">
                      <Check size={17} weight="bold" className="mt-0.5 shrink-0 text-spark" />
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="mt-8"><Button href="#contact" variant={p.featured ? "spark" : "ghost"} className="w-full">Start with this</Button></div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
