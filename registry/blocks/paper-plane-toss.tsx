"use client";

import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { useRef, useState } from "react";

const HOOPS = [
  { x: 0.42, y: 0.42 },
  { x: 0.66, y: 0.3 },
  { x: 0.86, y: 0.55 },
];
const ANCHOR = { x: 90, y: 0.7 };

/** Fling a paper plane. Drag it back, let go, and it glides on real physics: gravity, lift and drag. Thread it through the hoops, then fetch it for another go. */
export default function PaperPlaneToss() {
  const stage = useRef<HTMLDivElement>(null);
  const x = useMotionValue(ANCHOR.x);
  const y = useMotionValue(300);
  const rotate = useMotionValue(-10);
  const trail = useMotionValue("");
  const sim = useRef({ flying: false, grabbed: false, hit: new Set<number>(), pts: [] as string[], vx: 0, vy: 0 });
  const [score, setScore] = useState(0);
  const [flash, setFlash] = useState<number | null>(null);
  const [best, setBest] = useState(0);

  const home = () => {
    const h = stage.current?.clientHeight ?? 440;
    x.set(ANCHOR.x);
    y.set(h * ANCHOR.y);
    rotate.set(-10);
  };

  useAnimationFrame((_, delta) => {
    const box = stage.current;
    const s = sim.current;
    if (!box || !s.flying) {
      return;
    }
    const dt = Math.min(0.033, delta / 1000);
    const w = box.clientWidth;
    const ground = box.clientHeight - 34;
    const speed = Math.hypot(s.vx, s.vy);
    const lift = Math.min(330, Math.abs(s.vx) * 0.8);
    s.vy += (460 - lift) * dt;
    s.vx *= 1 - 0.18 * dt;
    s.vy *= 1 - 0.1 * dt;
    x.set(x.get() + s.vx * dt);
    y.set(y.get() + s.vy * dt);
    rotate.set((Math.atan2(s.vy, Math.max(30, s.vx)) * 180) / Math.PI);
    if (speed > 20) {
      s.pts.push(`${Math.round(x.get())} ${Math.round(y.get())}`);
      if (s.pts.length > 90) {
        s.pts.shift();
      }
      trail.set(`M${s.pts.join(" L")}`);
    }
    HOOPS.forEach((hoop, i) => {
      if (!s.hit.has(i) && Math.hypot(x.get() - hoop.x * w, y.get() - hoop.y * box.clientHeight) < 34) {
        s.hit.add(i);
        setScore((v) => v + 1);
        setFlash(i);
        setTimeout(() => setFlash(null), 500);
      }
    });
    if (y.get() >= ground || x.get() > w + 40 || x.get() < -40 || y.get() < -400 || speed < 12) {
      y.set(Math.min(y.get(), ground));
      s.flying = false;
      setBest((b) => Math.max(b, s.hit.size));
    }
  });

  return (
    <section className="[background-image:linear-gradient(#34312b17_1px,transparent_1px),linear-gradient(90deg,#34312b17_1px,transparent_1px)] [background-size:28px_28px] bg-[#cfe8ff] px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1000px]">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 text-[#10243e]">
          <h2 className="font-black tracking-[-0.052em] uppercase" style={{ fontSize: "clamp(2.25rem, 1.2rem + 4vw, 4.5rem)", lineHeight: 0.9 }}>Fold it.<br />Fling it.</h2>
          <div className="text-right font-mono text-[11px] tracking-[0.2em] uppercase">
            <p>Hoops this throw <b className="text-2xl">{score}</b>/3</p>
            <p className="opacity-60">Best: {best}</p>
          </div>
        </div>
        <div className="relative h-[26rem] touch-none overflow-hidden rounded-[28px] bg-gradient-to-b from-[#79b8ff] to-[#e8f4ff] select-none" ref={stage}>
          <div aria-hidden className="absolute top-10 left-[16%] h-10 w-36 rounded-full bg-white/80" />
          <div aria-hidden className="absolute top-24 right-[12%] h-12 w-44 rounded-full bg-white/70" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[34px] bg-[#6fbf73]" />
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible"><motion.path d={trail} fill="none" stroke="#10243e" strokeDasharray="2 8" strokeLinecap="round" strokeOpacity="0.5" strokeWidth="3" /></svg>
          {HOOPS.map((hoop, i) => (
            <motion.div animate={{ scale: flash === i ? 1.35 : 1 }} aria-hidden className="absolute size-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-[6px]" key={i} style={{ borderColor: flash === i ? "#ffd23f" : "#ff5d73", left: `${hoop.x * 100}%`, top: `${hoop.y * 100}%` }} />
          ))}
          <motion.button
            aria-label="Paper plane. Drag back and release to throw."
            className="absolute top-0 left-0 z-10 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none active:cursor-grabbing"
            onPointerDown={(event) => {
              const s = sim.current;
              if (s.flying) {
                return;
              }
              event.currentTarget.setPointerCapture(event.pointerId);
              s.grabbed = true;
              s.hit = new Set();
              s.pts = [];
              trail.set("");
              setScore(0);
            }}
            onPointerMove={(event) => {
              const s = sim.current;
              const box = stage.current;
              if (!s.grabbed || !box) {
                return;
              }
              const rect = box.getBoundingClientRect();
              const ax = ANCHOR.x;
              const ay = box.clientHeight * ANCHOR.y;
              let px = event.clientX - rect.left - ax;
              let py = event.clientY - rect.top - ay;
              const d = Math.hypot(px, py);
              if (d > 130) {
                px = (px / d) * 130;
                py = (py / d) * 130;
              }
              x.set(ax + px);
              y.set(ay + py);
              rotate.set((Math.atan2(-py, -px) * 180) / Math.PI);
            }}
            onPointerUp={() => {
              const s = sim.current;
              const box = stage.current;
              if (!s.grabbed || !box) {
                return;
              }
              s.grabbed = false;
              const dx = ANCHOR.x - x.get();
              const dy = box.clientHeight * ANCHOR.y - y.get();
              if (Math.hypot(dx, dy) < 14) {
                home();
                return;
              }
              s.vx = dx * 4;
              s.vy = dy * 4;
              s.flying = true;
            }}
            style={{ rotate, x, y }}
            type="button"
          >
            <svg className="h-9 w-14 drop-shadow-[0_6px_6px_rgb(0_0_0/0.25)]" viewBox="0 0 56 36">
              <path d="M2 18 L54 2 L38 34 L28 22 Z" fill="#fff" stroke="#10243e" strokeLinejoin="round" strokeWidth="2" />
              <path d="M2 18 L28 22 L54 2" fill="#dbe7f5" stroke="#10243e" strokeLinejoin="round" strokeWidth="2" />
              <path d="M28 22 L38 34 L34 20" fill="#c4d4e8" stroke="#10243e" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </motion.button>
          <p className="pointer-events-none absolute bottom-10 left-5 font-mono text-[11px] tracking-[0.2em] text-[#10243e] uppercase">Pull back · release</p>
          <button className="absolute right-4 bottom-10 cursor-pointer rounded-full bg-[#10243e] px-4 py-2 font-mono text-[11px] tracking-[0.2em] text-white uppercase active:scale-95" onClick={() => { sim.current.flying = false; home(); }} type="button">Fetch it</button>
        </div>
      </div>
    </section>
  );
}
