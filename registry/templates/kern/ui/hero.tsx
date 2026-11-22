"use client";

import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react";
import { Button, Container, Magnetic, Reveal } from "./fx";
import { CLIENTS, SITE } from "./site";
import { SpringTuner } from "./spring-tuner";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-20">
      <div aria-hidden className="kn-grid absolute inset-0" />
      <Container className="relative grid items-center gap-12 pb-20 pt-10 lg:grid-cols-[1.08fr_1fr] lg:gap-14 lg:pb-24 lg:pt-16">
        <div className="min-w-0">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.14em] shadow-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-spark opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-spark" />
              </span>
              {SITE.availability}
            </p>
          </Reveal>
          <h1 className="kn-display mt-6 text-[clamp(2.5rem,6vw,4.7rem)] leading-[1.03] text-balance">
            Interfaces that <span className="kn-mark kn-swipe">feel as good</span> as they look
          </h1>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">{SITE.description}</p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic><Button href="#contact">Book an intro call <ArrowUpRight size={18} weight="bold" /></Button></Magnetic>
              <Button href="#lab" variant="ghost">See the lab <ArrowDown size={18} weight="bold" /></Button>
            </div>
          </Reveal>
          <Reveal delay={0.26}>
            <div className="mt-12">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Recently shipped with</p>
              <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
                {CLIENTS.map((c) => (
                  <li key={c.name} className="flex items-center gap-2.5">
                    <span className="grid size-8 place-items-center rounded-lg border border-border bg-card font-mono text-xs font-semibold shadow-sm">{c.mark}</span>
                    <span className="text-[15px] font-medium text-foreground/80">{c.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.12} y={28}>
          <SpringTuner />
        </Reveal>
      </Container>
    </section>
  );
}
