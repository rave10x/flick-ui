"use client";

import { CheckIcon, SearchIcon } from "lucide-react";
import { animate, motion, useMotionValue, useMotionValueEvent, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

interface Milestone {
  label: string;
  note: string;
  time: string;
}

const MILESTONES: Milestone[] = [
  { label: "Picked up", note: "Collected from the sender", time: "Mon 09:12" },
  { label: "Origin hub", note: "Sorted and loaded", time: "Mon 18:40" },
  { label: "In transit", note: "On the road to the destination hub", time: "Tue 06:05" },
  { label: "Destination hub", note: "Arrives and is scanned", time: "Wed 11:30" },
  { label: "Delivered", note: "Handed to the receiver", time: "Wed 16:00" },
];

// A sample number that is "in transit". Replace the lookup with your API.
const SAMPLE = { code: "FLK-2048", stage: 2 };

const P: [number, number][] = [
  [60, 270],
  [190, 40],
  [390, 340],
  [540, 70],
];

const cubic = (t: number) => {
  const u = 1 - t;
  return [
    u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0],
    u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1],
  ] as [number, number];
};

const STEPS = 240;
const TABLE = (() => {
  const lengths = [0];
  let previous = cubic(0);
  for (let i = 1; i <= STEPS; i += 1) {
    const point = cubic(i / STEPS);
    lengths.push(lengths[i - 1] + Math.hypot(point[0] - previous[0], point[1] - previous[1]));
    previous = point;
  }
  return lengths;
})();

/** Point at a fraction of the route's length (so it matches pathLength). */
const pointAt = (fraction: number) => {
  const target = Math.min(1, Math.max(0, fraction)) * TABLE[STEPS];
  let low = 0;
  let high = STEPS;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (TABLE[mid] < target) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }
  return cubic(low / STEPS);
};

const PATH = `M${P[0][0]} ${P[0][1]} C ${P[1][0]} ${P[1][1]}, ${P[2][0]} ${P[2][1]}, ${P[3][0]} ${P[3][1]}`;

export interface ShipmentTrackerProps {
  accentClassName?: string;
  buttonClassName?: string;
  className?: string;
  heading?: string;
  initialStage?: number;
  milestones?: Milestone[];
  sampleCode?: string;
  strokeClassName?: string;
}

export default function ShipmentTracker({
  accentClassName = "border-blue-600 bg-blue-600 text-white",
  buttonClassName = "bg-blue-600 text-white hover:bg-blue-500",
  className = "mx-auto grid w-full max-w-6xl gap-8 px-6 py-20 lg:grid-cols-[1fr_1.25fr]",
  heading = "Track a shipment",
  initialStage = SAMPLE.stage,
  milestones = MILESTONES,
  sampleCode = SAMPLE.code,
  strokeClassName = "stroke-blue-500",
}: ShipmentTrackerProps) {
  const [value, setValue] = useState(sampleCode);
  const [stage, setStage] = useState<number | null>(initialStage);
  const [error, setError] = useState("");
  const progress = useMotionValue(0);
  const cx = useMotionValue(P[0][0]);
  const cy = useMotionValue(P[0][1]);
  const ring = useTransform(progress, (p) => p);

  useMotionValueEvent(ring, "change", (p) => {
    const [x, y] = pointAt(p);
    cx.set(x);
    cy.set(y);
  });

  const run = (target: number) => animate(progress, target, { duration: 1.8, ease: [0.22, 1, 0.36, 1] });

  useEffect(() => {
    const controls = run((initialStage + 0.4) / (milestones.length - 1));
    return () => controls.stop();
    // Play the sample once on mount.
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = value.trim().toUpperCase();
    if (cleaned === sampleCode.toUpperCase()) {
      setError("");
      setStage(initialStage);
      progress.set(0);
      run((initialStage + 0.4) / (milestones.length - 1));
    } else {
      setStage(null);
      setError(`We could not find that number. Try ${sampleCode}.`);
      animate(progress, 0, { duration: 0.5 });
    }
  };

  return (
    <section className={className}>
      <div className="flex flex-col gap-6">
        <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.02] font-semibold tracking-[-0.055em] text-balance">{heading}</h2>
        <form className="flex flex-col gap-2" onSubmit={submit}>
          <label className="text-sm font-medium" htmlFor="tracking-number">
            Tracking number
          </label>
          <div className="flex gap-2">
            <input
              className="bg-background h-12 min-w-0 flex-1 rounded-xl border px-4 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              id="tracking-number"
              onChange={(event) => setValue(event.target.value)}
              value={value}
            />
            <button
              className={`inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl px-5 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${buttonClassName}`}
              type="submit"
            >
              <SearchIcon className="size-4" />
              Track
            </button>
          </div>
          <p aria-live="polite" className="text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        </form>
        <ol className="bg-card flex flex-col rounded-3xl border px-6 pt-7 shadow-sm">
          {milestones.map((item, index) => {
            const done = stage !== null && index < stage;
            const current = stage === index;
            return (
              <li className="flex gap-4" key={item.label}>
                <div className="flex flex-col items-center">
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                      done || current ? accentClassName : "bg-background text-transparent"
                    }`}
                  >
                    {done ? <CheckIcon className="size-4" /> : current ? <span className="size-2 rounded-full bg-current" /> : null}
                  </span>
                  {index < milestones.length - 1 && (
                    <span className={`my-1 w-0.5 flex-1 transition-colors ${done ? "bg-foreground/40" : "bg-border"}`} />
                  )}
                </div>
                <div className={`pb-6 ${!done && !current ? "opacity-50" : ""}`}>
                  <p className="text-sm font-semibold">{item.label}</p>
                  <p className="text-muted-foreground text-sm">{item.note}</p>
                  <p className="text-muted-foreground mt-0.5 font-mono text-xs">{item.time}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="bg-card relative min-h-80 overflow-hidden rounded-[1.75rem] border [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_9%,transparent)_1px,transparent_1px)] [background-size:22px_22px]">
        <svg aria-label="Shipment route" className="size-full" role="img" viewBox="0 0 600 380">
          <path className="stroke-border" d={PATH} fill="none" strokeDasharray="6 8" strokeLinecap="round" strokeWidth="3" />
          <motion.path
            className={strokeClassName}
            d={PATH}
            fill="none"
            strokeLinecap="round"
            strokeWidth="4"
            style={{ pathLength: progress }}
          />
          {milestones.map((item, index) => {
            const [x, y] = pointAt(index / (milestones.length - 1));
            const reached = stage !== null && index <= stage;
            return (
              <g key={item.label}>
                <circle
                  className={reached ? "fill-foreground stroke-background" : "fill-muted stroke-border"}
                  cx={x}
                  cy={y}
                  r="9"
                  strokeWidth="3"
                />
                <text className="fill-muted-foreground text-[11px] font-medium" textAnchor="middle" x={x} y={y + 28}>
                  {item.label}
                </text>
              </g>
            );
          })}
          <motion.circle className="fill-foreground/15" cx={cx} cy={cy} r="20" />
          <motion.circle className={`fill-background ${strokeClassName}`} cx={cx} cy={cy} r="8" strokeWidth="4" />
        </svg>
      </div>
    </section>
  );
}
