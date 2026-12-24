"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { LiveNumber } from "./fx";

const RANGES = {
  "7D": { revenue: 41800, orders: 523, roas: 4.1, bars: [34, 48, 41, 62, 55, 70, 83], labels: ["M", "T", "W", "T", "F", "S", "S"] },
  "30D": { revenue: 184200, orders: 2301, roas: 4.4, bars: [30, 36, 33, 45, 41, 52, 49, 58, 55, 66, 72, 78], labels: ["1", "3", "5", "8", "11", "14", "17", "20", "23", "26", "28", "30"] },
  "90D": { revenue: 548900, orders: 6862, roas: 4.7, bars: [22, 28, 31, 38, 36, 47, 52, 58, 64, 71, 79, 92], labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"] },
} as const;
type Range = keyof typeof RANGES;

const CHANNELS = [
  { name: "Paid social", share: 46 },
  { name: "Search & SEO", share: 34 },
  { name: "Email & SMS", share: 20 },
];

export function Dashboard() {
  const [range, setRange] = useState<Range>("30D");
  const [hover, setHover] = useState<number | null>(null);
  const d = RANGES[range];
  const max = Math.max(...d.bars);

  const total = d.bars.reduce<number>((sum, value) => sum + value, 0);
  return (
    <div className="w-full overflow-hidden rounded-[1.5rem] border border-deep-ink/15 bg-deep text-deep-ink shadow-[var(--shadow-soft)]">
      <div className="flex items-center justify-between border-b border-deep-ink/15 px-5 py-3.5">
        <div className="flex items-center gap-2.5 text-sm">
          <span className="size-2.5 rounded-full bg-signal ring-1 ring-foreground/20" />
          <b className="font-semibold">Client dashboard</b>
          <span className="hidden text-deep-ink/75 sm:inline">Kiln Coffee</span>
        </div>
        <div role="tablist" aria-label="Date range" className="relative grid grid-cols-3 rounded-full bg-deep-ink/10 p-1 text-xs">
          {(Object.keys(RANGES) as Range[]).map((r) => (
            <button
              key={r}
              role="tab"
              aria-selected={range === r}
              type="button"
              onClick={() => { setRange(r); setHover(null); }}
              className="relative rounded-full px-3.5 py-1.5 font-mono"
            >
              {range === r && <motion.span layoutId="dash-pill" className="absolute inset-0 rounded-full bg-signal" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
              <span className={`relative ${range === r ? "text-signal-ink" : "text-deep-ink/75"}`}>{r}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 divide-x divide-deep-ink/15 border-b border-deep-ink/15">
        {[
          { l: "Revenue", v: <LiveNumber value={d.revenue} prefix="$" /> },
          { l: "Orders", v: <LiveNumber value={d.orders} /> },
          { l: "ROAS", v: <span className="tabular-nums">{d.roas.toFixed(1)}×</span> },
        ].map((k) => (
          <div key={k.l} className="px-2 py-4 sm:px-5">
            <p className="text-xs text-deep-ink/75">{k.l}</p>
            <p className="mt-1 text-lg font-semibold tracking-tight sm:text-[1.7rem]">{k.v}</p>
          </div>
        ))}
      </div>

      <div className="px-5 pb-2 pt-5">
        <div className="relative flex h-44 items-end gap-1.5 sm:gap-2" onMouseLeave={() => setHover(null)}>
          {d.bars.map((h, i) => (
            <button key={`${range}-${i}`} type="button" className="relative flex h-full min-w-0 flex-1 items-end"
              aria-label={`${d.labels[i]} · $${Math.round(h / total * d.revenue)}`}
              onFocus={() => setHover(i)} onBlur={() => setHover(null)}
              onClick={() => setHover(i)} onMouseEnter={() => setHover(i)}>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(h / max) * 100}%` }}
                transition={{ duration: 0.7, delay: i * 0.03, ease: [0.22, 1, 0.36, 1] }}
                className={`w-full rounded-t-md transition-colors duration-200 ${(hover ?? d.bars.length - 1) === i ? "bg-signal" : "bg-deep-ink/60"}`}
              />
              {hover === i && (
                <span className="pointer-events-none absolute -top-8 z-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 font-mono text-[10px] text-background">
                  ${Math.round((h / total) * d.revenue).toLocaleString("en-US")}
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="mt-2 flex gap-1.5 sm:gap-2">
          {d.labels.map((l, i) => (
            <span key={i} className="flex-1 text-center font-mono text-[9px] text-deep-ink/75">{l}</span>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 border-t border-deep-ink/15 px-5 py-4">
        {CHANNELS.map((c, i) => (
          <div key={c.name} className="flex items-center gap-3 text-xs">
            <span className="w-24 shrink-0 text-deep-ink/75">{c.name}</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-deep-ink/10">
              <motion.div
                key={range}
                initial={{ width: 0 }}
                animate={{ width: `${c.share}%` }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-signal"
              />
            </div>
            <span className="w-8 text-right font-mono tabular-nums">{c.share}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
