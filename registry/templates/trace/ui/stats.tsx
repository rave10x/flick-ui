"use client";

import StatsBand from "@/components/blocks/stats-band";
import { Container, Reveal } from "./fx";
import { STATS } from "./site";

/** Flick UI "Stats band" block styled for Trace warehouse telemetry. */
export function Stats() {
  return (
    <section aria-label="Warehouse telemetry">
      <Container className="py-8">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-border">
            <StatsBand
              accentClassName="text-spark"
              className="bg-foreground text-background"
              dividerClassName="divide-background/15"
              mutedClassName="text-background/70"
              stats={STATS}
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
