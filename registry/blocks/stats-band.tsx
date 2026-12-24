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

interface Tone {
  accent: string;
  muted: string;
}

const Item = ({ stat, tone }: { stat: Stat; tone: Tone }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6, once: true });

  return (
    <div className="@container flex flex-col gap-3 px-3 py-7 md:px-5" ref={ref}>
      <div className="flex items-baseline text-[clamp(1.5rem,20cqw,4rem)] font-bold tracking-[-0.055em]">
        <Odometer format={{ maximumFractionDigits: 0 }} value={inView ? stat.value : 0} />
        {stat.suffix && <span className={`whitespace-pre ${tone.accent}`}>{stat.suffix}</span>}
      </div>
      <p className={`text-sm ${tone.muted}`}>{stat.label}</p>
    </div>
  );
};

/** A dark band of figures that roll up when scrolled into view. */
export default function StatsBand({
  accentClassName = "text-sky-400",
  className = "bg-[#101a30] bg-[linear-gradient(110deg,#19469366,transparent_55%)] py-6 text-white",
  dividerClassName = "divide-white/10",
  mutedClassName = "text-white/70",
  stats = STATS,
}: {
  /** Colour of the suffix after each number. */
  accentClassName?: string;
  /** Background and text colour of the whole band. */
  className?: string;
  dividerClassName?: string;
  mutedClassName?: string;
  stats?: Stat[];
}) {
  return (
    <section className={className}>
      <div className={`mx-auto grid max-w-[88rem] grid-cols-2 px-0 md:px-6 lg:grid-cols-4 lg:divide-x ${dividerClassName}`}>
        {stats.map((stat) => (
          <Item key={stat.label} stat={stat} tone={{ accent: accentClassName, muted: mutedClassName }} />
        ))}
      </div>
    </section>
  );
}
