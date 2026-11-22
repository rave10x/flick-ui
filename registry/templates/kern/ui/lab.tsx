"use client";

import { animate, motion, Reorder, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { Container, Divider, Marker, Reveal, SectionHead } from "./fx";
import { LAB } from "./site";

/* ---------- 1. magnetic pull ---------- */
function Magnet() {
  const area = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 15, mass: 0.5 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 15, mass: 0.5 });
  const move = (e: MouseEvent) => {
    if (reduce) return;
    const r = area.current?.getBoundingClientRect();
    if (!r) return;
    x.set(Math.max(-60, Math.min(60, (e.clientX - (r.left + r.width / 2)) * 0.4)));
    y.set(Math.max(-40, Math.min(40, (e.clientY - (r.top + r.height / 2)) * 0.4)));
  };
  return (
    <div ref={area} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }} className="grid size-full place-items-center">
      <motion.span style={{ x, y }} className="rounded-xl bg-spark px-5 py-3 text-sm font-medium text-spark-ink shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25),0_10px_24px_-10px_var(--spark)]">Hover near me</motion.span>
    </div>
  );
}

/* ---------- 2. overshoot switch ---------- */
function Switch() {
  const [on, setOn] = useState(true);
  return (
    <div className="flex size-full flex-col items-center justify-center gap-3">
      <button type="button" role="switch" aria-checked={on} onClick={() => setOn((v) => !v)} className={`relative h-10 w-[4.6rem] rounded-full border border-border p-1 transition-colors duration-300 ${on ? "bg-spark" : "bg-surface"}`}>
        <motion.span layout transition={{ type: "spring", stiffness: 520, damping: 17 }} className={`block size-8 rounded-full bg-background shadow-md ${on ? "ml-auto" : ""}`} />
        <span className="sr-only">Notifications</span>
      </button>
      <span className="font-mono text-xs text-muted-foreground">{on ? "On" : "Off"}</span>
    </div>
  );
}

/* ---------- 3. contrast check ---------- */
const lum = (l: number) => {
  // grey scale to relative luminance
  const c = l / 100;
  const lin = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  return lin;
};
function Contrast() {
  const [fg, setFg] = useState(18);
  const [bg, setBg] = useState(92);
  const a = lum(fg);
  const b = lum(bg);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  const pass = ratio >= 4.5;
  return (
    <div className="flex size-full flex-col justify-between gap-3 p-4">
      <div className="grid flex-1 place-items-center rounded-lg border border-border text-3xl font-bold" style={{ background: `hsl(0 0% ${bg}%)`, color: `hsl(0 0% ${fg}%)` }}>Aa</div>
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="tabular-nums">{ratio.toFixed(2)} : 1</span>
        <span className={`rounded-md px-2 py-0.5 font-medium ${pass ? "bg-spark text-spark-ink" : "bg-foreground/10 text-muted-foreground"}`}>{pass ? "Passes AA" : "Fails AA"}</span>
      </div>
      <div className="grid gap-1.5">
        <input aria-label="Text lightness" type="range" min={0} max={100} value={fg} onChange={(e) => setFg(Number(e.target.value))} className="kn-range w-full" />
        <input aria-label="Background lightness" type="range" min={0} max={100} value={bg} onChange={(e) => setBg(Number(e.target.value))} className="kn-range w-full" />
      </div>
    </div>
  );
}

/* ---------- 4. easing race ---------- */
const LANES = [
  { name: "linear", opts: { duration: 1.2, ease: "linear" as const } },
  { name: "ease-out", opts: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
  { name: "ease-in-out", opts: { duration: 1.2, ease: [0.65, 0, 0.35, 1] as [number, number, number, number] } },
  { name: "spring", opts: { type: "spring" as const, stiffness: 150, damping: 11 } },
];
function Lane({ name, opts, run }: { name: string; opts: (typeof LANES)[number]["opts"]; run: number }) {
  const x = useMotionValue(0);
  // keep the dot inside the lane: map 0..1 to 4%..88%, leaving room for the spring to overshoot
  const left = useTransform(x, (v) => `${4 + v * 84}%`);
  useEffect(() => {
    if (!run) return;
    x.set(0);
    const controls = animate(x, 1, opts);
    return () => controls.stop();
  }, [run, x, opts]);
  return (
    <div className="grid grid-cols-[5.4rem_1fr] items-center gap-2 text-[11px]">
      <span className="font-mono text-muted-foreground">{name}</span>
      <div className="relative h-5 rounded-md bg-surface">
        <motion.span style={{ left }} className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-spark" />
      </div>
    </div>
  );
}
function Race() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex size-full flex-col justify-between gap-2 p-4">
      <div className="grid gap-2">{LANES.map((l) => <Lane key={l.name} name={l.name} opts={l.opts} run={run} />)}</div>
      <button type="button" onClick={() => setRun((r) => r + 1)} className="h-8 rounded-md border border-border text-xs font-semibold transition-colors hover:bg-surface">{run ? "Run again" : "Play"}</button>
    </div>
  );
}

/* ---------- 5. rubber band ---------- */
function Rubber() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div ref={box} className="grid size-full place-items-center overflow-hidden">
      <motion.div drag dragSnapToOrigin dragElastic={0.45} dragConstraints={box} whileDrag={{ scale: 1.08, cursor: "grabbing" }} transition={{ type: "spring", stiffness: 300, damping: 14 }} className="grid size-16 cursor-grab touch-none place-items-center rounded-xl bg-foreground font-mono text-xs text-background shadow-lg">drag</motion.div>
    </div>
  );
}

/* ---------- 6. reorder list ---------- */
function ReorderDemo() {
  const [items, setItems] = useState(["Audit", "Prototype", "Build", "Hand off"]);
  return (
    <Reorder.Group axis="y" values={items} onReorder={setItems} className="flex size-full flex-col justify-center gap-1.5 p-4">
      {items.map((i) => (
        <Reorder.Item key={i} value={i} whileDrag={{ scale: 1.04, boxShadow: "0 12px 24px -10px rgb(0 0 0 / 0.35)" }} className="flex cursor-grab touch-none items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5 text-sm font-medium">
          <span aria-hidden className="grid grid-cols-2 gap-0.5">{[0, 1, 2, 3].map((d) => <span key={d} className="size-[3px] rounded-full bg-muted-foreground" />)}</span>
          {i}
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
}

const DEMOS: Record<string, ReactNode> = { magnet: <Magnet />, switch: <Switch />, contrast: <Contrast />, race: <Race />, rubber: <Rubber />, reorder: <ReorderDemo /> };

export function Lab() {
  return (
    <section id="lab">
      <Divider />
      <Container className="py-20 lg:py-28">
        <SectionHead n="02" label="The lab" title={<>Small experiments, <Marker>all playable</Marker></>} text="This is how I think about interaction. Each one is a few dozen lines, and each one is yours to poke." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LAB.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 0.07}>
              <article className="flex h-full flex-col rounded-3xl bg-surface p-4 md:p-5">
                <div className="kn-checker h-52 overflow-hidden rounded-2xl border border-border">{DEMOS[t.id]}</div>
                <div className="px-1 pb-1 pt-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground"><span className="text-spark-text">{String(i + 1).padStart(2, "0")}</span> / {t.title}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-foreground/80">{t.note}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
