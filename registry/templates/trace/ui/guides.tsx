"use client";

import HoverRevealList from "@/components/blocks/hover-reveal-list";
import { Container, Reveal } from "./fx";
import { GUIDES } from "./site";

/** Flick UI "Hover reveal list" block for Trace wiring notes & build guides. */
export function Guides() {
  return (
    <section className="scroll-mt-20 border-t border-border/80 py-16 lg:py-24" id="guides">
      <Container>
        <Reveal>
          <h2 className="tr-display max-w-xl text-3xl leading-[1.08] text-balance sm:text-4xl lg:text-5xl">
            Bench wiring &amp; firmware notes
          </h2>
          <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            Tested pinouts, power budgets, and ROS 2 bring-up notes published alongside every board we stock.
          </p>
        </Reveal>

        <Reveal className="mt-8" delay={0.08}>
          <HoverRevealList
            className="w-full"
            heading=""
            items={GUIDES}
            titleClassName="tr-display text-[clamp(1.35rem,1rem+1.6vw,2.25rem)] leading-tight text-balance"
          />
        </Reveal>
      </Container>
    </section>
  );
}
