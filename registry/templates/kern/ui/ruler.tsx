"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";

/** A measuring ruler down the left edge. The marker and readout follow how far you have scrolled. */
export function Ruler() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const top = useTransform(p, (v) => `${v * 100}%`);
  const read = useTransform(p, (v) => String(Math.round(v * 100)).padStart(2, "0"));

  return (
    <div aria-hidden className="pointer-events-none fixed left-5 top-1/2 z-30 hidden h-[44vh] -translate-y-1/2 xl:block">
      <div className="kn-ruler relative h-full w-4" />
      <motion.div style={{ top }} className="absolute left-0 flex -translate-y-1/2 items-center gap-1.5">
        <span className="h-px w-5 bg-spark" />
        <motion.span className="rounded bg-spark px-1 font-mono text-[10px] font-semibold text-spark-ink">{read}</motion.span>
      </motion.div>
    </div>
  );
}
