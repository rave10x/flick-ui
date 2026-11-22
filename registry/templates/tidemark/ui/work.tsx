"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import type { MouseEvent } from "react";
import { Reveal, Spotlight } from "./fx";
import { PHOTOS } from "./photos";

const CASES = [
  { brand: "Kiln Coffee", kind: "DTC subscription", img: PHOTOS.coffee, big: "+212%", bigLabel: "subscriber growth", stats: ["3.8× ROAS", "−44% CAC"] },
  { brand: "Marlow Resorts", kind: "Hospitality", img: PHOTOS.hotel, big: "+38%", bigLabel: "direct bookings", stats: ["$2.1M booked", "5.1× ROAS"] },
  { brand: "Hearth & Form", kind: "Home goods", img: PHOTOS.home, big: "2.4×", bigLabel: "conversion rate", stats: ["+96% AOV", "31% repeat"] },
  { brand: "Meridian Cities", kind: "Travel media", img: PHOTOS.city, big: "4M", bigLabel: "monthly organic reach", stats: ["#1 for 38 terms", "−58% CPC"] },
];

function TiltCard({ c, i }: { c: (typeof CASES)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useSpring(useMotionValue(0.5), { stiffness: 180, damping: 18 });
  const py = useSpring(useMotionValue(0.5), { stiffness: 180, damping: 18 });
  const rotY = useTransform(px, [0, 1], [-5, 5]);
  const rotX = useTransform(py, [0, 1], [5, -5]);
  const move = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const leave = () => { px.set(0.5); py.set(0.5); };
  return (
    <Reveal delay={(i % 2) * 0.08}>
      <motion.div ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1100 }}>
        <Spotlight className="group rounded-[1.75rem] border border-border bg-card">
          <a href="#contact" className="block">
            <div className="relative aspect-[16/11] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.img} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-medium backdrop-blur">{c.kind}</span>
            </div>
            <div className="flex items-end justify-between gap-4 p-6">
              <div>
                <h3 className="tm-display text-3xl tracking-tight">{c.brand}</h3>
                <p className="mt-1 flex gap-2 text-sm text-muted-foreground">
                  {c.stats.map((s) => <span key={s} className="rounded-full bg-surface px-2.5 py-0.5">{s}</span>)}
                </p>
              </div>
              <div className="text-right">
                <p className="tm-display text-5xl leading-none tracking-tight">{c.big}</p>
                <p className="mt-1 text-xs text-muted-foreground">{c.bigLabel}</p>
              </div>
            </div>
          </a>
        </Spotlight>
      </motion.div>
    </Reveal>
  );
}

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1240px] px-5 py-24 md:px-8">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">Case studies</p>
        <h2 className="mt-4 max-w-3xl tm-display text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.06] tracking-tight">
          Brands we have <span className="tm-hl">grown</span>
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {CASES.map((c, i) => <TiltCard key={c.brand} c={c} i={i} />)}
      </div>
    </section>
  );
}
