"use client";

import ShipmentTracker from "@/components/blocks/shipment-tracker";
import { useCart } from "./cart-context";
import { Container, Reveal } from "./fx";

const TRACE_MILESTONES = [
  { label: "Pick ticket queued", note: "Parts pulled from ESD carousel", time: "Today 14:05" },
  { label: "Static-shield packed", note: "Lot verified & desiccant sealed", time: "Today 15:20" },
  { label: "Courier air hub", note: "In transit from Berlin / Austin", time: "Day 1 22:10" },
  { label: "Local depot", note: "Cleared for morning van", time: "Day 2 07:30" },
  { label: "Bench delivery", note: "Signed at lab receiving desk", time: "Day 2 11:15" },
];

/** Flick UI "Shipment tracker" block connected to live Trace checkout orders. */
export function Tracker() {
  const { lastTrackingCode } = useCart();

  return (
    <section className="scroll-mt-20 border-t border-border/80 bg-surface/40 py-16 lg:py-24" id="track">
      <Container>
        <Reveal>
          <ShipmentTracker
            accentClassName="border-spark bg-spark text-spark-ink"
            buttonClassName="bg-spark text-spark-ink hover:opacity-90"
            className="grid w-full gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-12"
            heading="Live ESD dispatch tracker"
            initialStage={lastTrackingCode ? 1 : 2}
            key={lastTrackingCode ?? "default"}
            milestones={TRACE_MILESTONES}
            sampleCode={lastTrackingCode ?? "TRC-2048"}
            strokeClassName="stroke-spark"
          />
        </Reveal>
      </Container>
    </section>
  );
}
