"use client";

import { useInView } from "motion/react";
import { useRef } from "react";

import { Odometer } from "@/components/ui/odometer";

export interface Stat {
  label: string;
  suffix?: string;
  value: number;
}

// Sample figures. Replace with your own.
const STATS: Stat[] = [
  { label: "Cities delivered to", value: 48 },
  { label: "Orders shipped", suffix: "+", value: 12400 },
  { label: "Average delivery", suffix: " days", value: 4 },
  { label: "Partner hubs", value: 27 },
];

const Item = ({ stat }: { stat: Stat }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6, once: true });

  return (
    <div className="flex flex-col gap-2 px-6 py-8 md:px-8" ref={ref}>
      <div className="flex items-baseline text-5xl font-bold tracking-tight md:text-6xl">
        <Odometer format={{ maximumFractionDigits: 0 }} value={inView ? stat.value : 0} />
        {stat.suffix && <span className="text-sky-400">{stat.suffix}</span>}
      </div>
      <p className="text-sm text-white/70">{stat.label}</p>
    </div>
  );
};

/** A dark band of figures that roll up when scrolled into view. */
export default function StatsBand({ stats = STATS }: { stats?: Stat[] }) {
  return (
    <section className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-[88rem] grid-cols-2 divide-white/10 px-0 md:px-6 lg:grid-cols-4 lg:divide-x">
        {stats.map((stat) => (
          <Item key={stat.label} stat={stat} />
        ))}
      </div>
    </section>
  );
}
