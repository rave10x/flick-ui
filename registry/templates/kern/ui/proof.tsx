"use client";

import StatsBand from "@/components/blocks/stats-band";
import { Container, Reveal } from "./fx";
import { STATS } from "./site";

/** The Flick "Stats band" block, with its digits rolling up, dressed in this template's colours. */
export function Proof() {
  return (
    <section aria-label="In numbers">
      <Container className="py-6">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-border">
            <StatsBand
              accentClassName="text-spark"
              className="bg-foreground text-background"
              dividerClassName="divide-background/15"
              mutedClassName="text-background/65"
              stats={STATS}
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
