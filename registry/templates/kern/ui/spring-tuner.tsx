"use client";

import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion } from "motion/react";
import { useMemo, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { Corners } from "./fx";

interface Params {
  damping: number;
  mass: number;
  stiffness: number;
}

const PRESETS: { name: string; p: Params }[] = [
  { name: "Snappy", p: { stiffness: 420, damping: 30, mass: 1 } },
  { name: "Soft", p: { stiffness: 120, damping: 20, mass: 1 } },
  { name: "Bouncy", p: { stiffness: 260, damping: 9, mass: 1 } },
  { name: "Heavy", p: { stiffness: 180, damping: 26, mass: 2.4 } },
];

/** Step a damped spring from 0 to 1 and report what it does. This mirrors how the puck moves. */
function simulate({ stiffness, damping, mass }: Params) {
  const dt = 1 / 240;
  const steps = 240 * 2.4;
  const points: number[] = [];
  let x = 0;
  let v = 0;
  let peak = 0;
  let lastOff = 0;
  for (let i = 0; i < steps; i++) {
    v += ((-stiffness * (x - 1) - damping * v) / mass) * dt;
    x += v * dt;
    points.push(x);
    peak = Math.max(peak, x);
    if (Math.abs(x - 1) > 0.01) lastOff = i;
  }
  return { points, overshoot: Math.max(0, peak - 1) * 100, settle: (lastOff + 1) / 240 };
}

const W = 300;
const H = 120;
const TOP = 1.7; // graph height in units of the target

/** Draw only the part of the response that matters: the settle time plus some air. */
function curve(points: number[], settle: number) {
  const window = Math.min(points.length, Math.ceil(Math.min(2.4, Math.max(0.7, settle * 1.7)) * 240));
  const stride = 3;
  return points
    .slice(0, window)
    .filter((_, i) => i % stride === 0)
    .map((v, i, a) => `${i ? "L" : "M"}${((i / (a.length - 1)) * W).toFixed(1)} ${(H - (Math.min(v, TOP) / TOP) * H).toFixed(1)}`)
    .join(" ");
}

function Slider({ label, value, min, max, step, onChange, unit = "" }: { label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; unit?: string }) {
  return (
    <label className="grid grid-cols-[5.2rem_1fr_3.2rem] items-center gap-3 text-sm">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="kn-range w-full" aria-label={label} />
      <span className="text-right font-mono tabular-nums">{value}{unit}</span>
    </label>
  );
}

/** A real spring you can tune. The puck chases your pointer using exactly the numbers on screen. */
export function SpringTuner() {
  const reduce = useReducedMotion();
  const [p, setP] = useState<Params>(PRESETS[2].p);
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.12);
  const [pos, setPos] = useState(0.12);
  const pressed = useRef(false);
  const side = useRef(false);
  const stats = useMemo(() => simulate(p), [p]);
  const path = useMemo(() => curve(stats.points, stats.settle), [stats]);

  useMotionValueEvent(x, "change", (v) => setPos(v));

  const go = (to: number, params = p) => {
    const target = Math.min(0.96, Math.max(0.04, to));
    if (reduce) {
      x.set(target);
      return;
    }
    animate(x, target, { type: "spring", ...params });
  };

  const fromPointer = (e: PointerEvent<HTMLDivElement>) => {
    const r = track.current?.getBoundingClientRect();
    if (r) go((e.clientX - r.left) / r.width);
  };

  const replay = (params = p) => {
    side.current = !side.current;
    go(side.current ? 0.9 : 0.1, params);
  };

  return (
    <div className="relative rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] sm:p-6">
      <Corners />
      <div className="flex items-center justify-between">
        <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-muted-foreground">Spring tuner</p>
        <span className="flex items-center gap-2 text-xs text-muted-foreground"><span className="size-1.5 rounded-full bg-spark" />Live</span>
      </div>

      <div
        ref={track}
        role="slider"
        aria-label="Spring target. Press or drag along the track."
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.max(0, Math.min(100, Math.round(pos * 100)))}
        tabIndex={0}
        onPointerDown={(e) => { pressed.current = true; e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e); }}
        onPointerMove={(e) => pressed.current && fromPointer(e)}
        onLostPointerCapture={() => { pressed.current = false; }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(x.get() + 0.15); if (e.key === "ArrowLeft") go(x.get() - 0.15); }}
        className="kn-checker kn-ticks relative mt-4 h-16 cursor-ew-resize touch-none overflow-hidden rounded-2xl border border-border outline-none focus-visible:ring-2 focus-visible:ring-spark"
      >
        <motion.span aria-hidden className="absolute top-1/2 size-9 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-spark shadow-[0_8px_20px_-8px_var(--spark)]" style={{ left: `${pos * 100}%` }} />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-1.5 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">press or drag</span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 h-36 w-full rounded-xl bg-[#18191c] p-3" preserveAspectRatio="none" role="img" aria-label="Spring response curve">
        {Array.from({ length: 15 }, (_, i) => (
          <path key={i} d={`M${i * 20} 0v120 M0 ${i * 20}h300`} stroke="#ffffff15" />
        ))}
        <path d={`${path} L300 120H0Z`} fill="var(--spark)" opacity=".13" />
        <line x1="0" x2={W} y1={H - (1 / TOP) * H} y2={H - (1 / TOP) * H} stroke="var(--border)" strokeDasharray="4 4" />
        <line x1="0" x2={W} y1={H} y2={H} stroke="var(--border)" />
        <path d={path} fill="none" stroke="var(--spark)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <p className="mt-1 flex justify-between font-mono text-xs text-muted-foreground">
        <span>settles in <b className="font-semibold text-foreground">{stats.settle.toFixed(2)}s</b></span>
        <span>overshoot <b className="font-semibold text-foreground">{stats.overshoot.toFixed(0)}%</b></span>
      </p>

      <div className="mt-5 grid gap-3">
        <Slider label="Stiffness" value={p.stiffness} min={60} max={500} step={10} onChange={(n) => setP({ ...p, stiffness: n })} />
        <Slider label="Damping" value={p.damping} min={4} max={50} step={1} onChange={(n) => setP({ ...p, damping: n })} />
        <Slider label="Mass" value={p.mass} min={0.5} max={3} step={0.1} onChange={(n) => setP({ ...p, mass: Number(n.toFixed(1)) })} />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {PRESETS.map((s) => (
          <button key={s.name} type="button" onClick={() => { setP(s.p); replay(s.p); }} aria-pressed={p === s.p} className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${p === s.p ? "border-foreground bg-foreground text-background" : "border-border hover:bg-surface"}`}>{s.name}</button>
        ))}
        <button type="button" onClick={() => replay()} className="ml-auto rounded-lg bg-spark px-3 py-1.5 text-xs font-medium text-spark-ink transition-transform active:scale-95">Replay</button>
      </div>
    </div>
  );
}
