"use client";

import FaqFold from "@/components/blocks/faq-fold";
import { Container, Reveal } from "./fx";
import { FAQ } from "./site";

/** Flick UI "FAQ fold" block for Trace shipping and lab support. */
export function Faq() {
  return (
    <section className="scroll-mt-20 border-t border-border/80 py-16 lg:py-24" id="faq">
      <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <h2 className="tr-display text-3xl leading-[1.08] text-balance sm:text-4xl">
            Dispatch &amp; lab terms
          </h2>
          <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-muted-foreground">
            Clear rules on ESD handling, academic purchase orders, and hardware replacement.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <FaqFold className="flex w-full flex-col" heading="" items={FAQ} />
        </Reveal>
      </Container>
    </section>
  );
}
