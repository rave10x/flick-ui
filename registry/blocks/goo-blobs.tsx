"use client";

import { useAnimationFrame, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

interface Blob {
  r: number;
  vx: number;
  vy: number;
  x: number;
  y: number;
}

const seeded = (i: number) => {
  const v = Math.sin(i * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

const makeBlob = (i: number, w: number, h: number): Blob => ({ r: 34 + seeded(i) * 40, vx: (seeded(i + 9) - 0.5) * 140, vy: (seeded(i + 4) - 0.5) * 140, x: seeded(i + 1) * w, y: seeded(i + 2) * h });

/** A tray of liquid blobs. They drift and merge through a goo filter, chase your pointer, and every click drops another one in. */
export default function GooBlobs() {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLSpanElement | null)[]>([]);
  const blobs = useRef<Blob[]>([]);
  const pointer = useRef<{ x: number; y: number; on: boolean }>({ on: false, x: 0, y: 0 });
  const [count, setCount] = useState(7);

  useAnimationFrame((_, delta) => {
    const box = stage.current;
    if (!box) {
      return;
    }
    const { clientHeight: h, clientWidth: w } = box;
    while (blobs.current.length < count) {
      blobs.current.push(makeBlob(blobs.current.length, w, h));
    }
    blobs.current.length = count;
    const dt = Math.min(0.033, delta / 1000);
    blobs.current.forEach((b, i) => {
      if (pointer.current.on) {
        b.vx += (pointer.current.x - b.x) * 0.7 * dt;
        b.vy += (pointer.current.y - b.y) * 0.7 * dt;
      }
      b.vx *= 1 - 0.7 * dt;
      b.vy *= 1 - 0.7 * dt;
      if (!reduce) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
      }
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx); }
      if (b.x > w - b.r) { b.x = w - b.r; b.vx = -Math.abs(b.vx); }
      if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy); }
      if (b.y > h - b.r) { b.y = h - b.r; b.vy = -Math.abs(b.vy); }
      const el = els.current[i];
      if (el) {
        el.style.transform = `translate(${b.x - b.r}px, ${b.y - b.r}px)`;
      }
    });
  });

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#ff824d38,transparent_70%)] bg-[#fff1e6] px-4 py-14 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-[1000px]">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3 text-[#3a0d1e]">
          <h2 className="font-black tracking-[-0.052em] uppercase" style={{ fontSize: "clamp(2.25rem, 1.2rem + 4vw, 4.5rem)", lineHeight: 0.9 }}>Make a mess.<br />Make it merge.</h2>
          <div className="flex gap-2 font-mono text-[11px] tracking-[0.2em] uppercase">
            <button className="cursor-pointer rounded-full bg-[#3a0d1e] px-4 py-2 text-[#fff1e6] active:scale-95" onClick={() => setCount((c) => Math.min(18, c + 1))} type="button">+ Blob</button>
            <button className="cursor-pointer rounded-full border border-[#3a0d1e]/40 px-4 py-2 active:scale-95" onClick={() => setCount(3)} type="button">Drain</button>
          </div>
        </div>
        <svg aria-hidden className="absolute size-0">
          <defs>
            <filter id="goo-filter">
              <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="14" />
              <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11" />
            </filter>
          </defs>
        </svg>
        <div
          className="relative h-[28rem] cursor-pointer touch-none overflow-hidden rounded-[28px] bg-[#ffd9c2]"
          onClick={() => setCount((c) => Math.min(18, c + 1))}
          onPointerLeave={() => (pointer.current.on = false)}
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            pointer.current = { on: true, x: event.clientX - rect.left, y: event.clientY - rect.top };
          }}
          ref={stage}
        >
          <div className="absolute inset-0" style={{ filter: "url(#goo-filter)" }}>
            {Array.from({ length: count }, (_, i) => (
              <span className="absolute top-0 left-0 block rounded-full" key={i} ref={(el) => { els.current[i] = el; }} style={{ background: "#ff2e63", height: (34 + seeded(i) * 40) * 2, width: (34 + seeded(i) * 40) * 2 }} />
            ))}
          </div>
          <p className="pointer-events-none absolute bottom-4 left-5 font-mono text-[11px] tracking-[0.2em] text-[#3a0d1e] uppercase">{count} blobs · click anywhere to add one</p>
        </div>
      </div>
    </section>
  );
}
