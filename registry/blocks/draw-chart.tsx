"use client";

import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useState } from "react";

const W = 600;
const H = 260;
const PAD = 24;

const DATA = [
  { label: "Jan", value: 12400 },
  { label: "Feb", value: 15800 },
  { label: "Mar", value: 14200 },
  { label: "Apr", value: 19600 },
  { label: "May", value: 22100 },
  { label: "Jun", value: 20800 },
  { label: "Jul", value: 27400 },
  { label: "Aug", value: 31200 },
  { label: "Sep", value: 29800 },
  { label: "Oct", value: 36500 },
  { label: "Nov", value: 41200 },
  { label: "Dec", value: 48600 },
];

const curve = (pts: number[][]) => {
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
  }
  return d;
};

/** A revenue line that draws itself in, then follows the pointer. The headline number rolls to the point under it. */
export default function DrawChart({ data = DATA }: { data?: { label: string; value: number }[] }) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(data.length - 1);
  const max = Math.max(...data.map((item) => item.value)) * 1.1;
  const points = data.map((item, index) => [
    PAD + (index / (data.length - 1)) * (W - PAD * 2),
    H - PAD - (item.value / max) * (H - PAD * 2),
  ]);
  const line = curve(points);
  const area = `${line}L${points[points.length - 1][0]},${H}L${points[0][0]},${H}Z`;

  const value = useSpring(data[active].value, { damping: 28, stiffness: 140 });
  value.set(data[active].value);
  const shown = useTransform(value, (v) => `$${Math.round(v).toLocaleString("en-US")}`);
  const growth = Math.round(((data[active].value - data[0].value) / data[0].value) * 100);

  return (
    <section className="[background-image:linear-gradient(#34312b17_1px,transparent_1px),linear-gradient(90deg,#34312b17_1px,transparent_1px)] [background-size:40px_40px] bg-white px-6 py-16 text-slate-900 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-xs tracking-[0.16em] text-slate-500 uppercase">Monthly revenue · {data[active].label}</p>
        <div className="mt-2 flex flex-wrap items-baseline gap-3">
          <motion.span className="text-5xl font-semibold tracking-[-0.052em] tabular-nums sm:text-6xl">{shown}</motion.span>
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-sm font-medium text-emerald-700">+{growth}% since Jan</span>
        </div>

        <div
          className="relative mt-8 touch-none"
          onPointerLeave={() => setActive(data.length - 1)}
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const ratio = (event.clientX - rect.left) / rect.width;
            setActive(Math.min(data.length - 1, Math.max(0, Math.round(ratio * (data.length - 1)))));
          }}
        >
          <svg aria-label="Revenue by month" className="h-auto w-full overflow-visible" role="img" viewBox={`0 0 ${W} ${H}`}>
            <defs>
              <linearGradient id="draw-chart-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((row) => (
              <line key={row} stroke="#e2e8f0" strokeDasharray="3 6" x1={0} x2={W} y1={H * row} y2={H * row} />
            ))}
            <motion.path
              d={area}
              fill="url(#draw-chart-fill)"
              initial={{ opacity: 0 }}
              transition={{ delay: reduceMotion ? 0 : 1, duration: 0.9 }}
              viewport={{ once: true }}
              whileInView={{ opacity: 1 }}
            />
            <motion.path
              d={line}
              fill="none"
              initial={{ pathLength: reduceMotion ? 1 : 0 }}
              stroke="#2563eb"
              strokeLinecap="round"
              strokeWidth={3}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              whileInView={{ pathLength: 1 }}
            />
            <line stroke="#94a3b8" strokeDasharray="3 4" x1={points[active][0]} x2={points[active][0]} y1={PAD / 2} y2={H} />
            {points.map(([cx, cy], index) => (
              <motion.circle
                animate={{ r: index === active ? 7 : 3.5 }}
                cx={cx}
                cy={cy}
                fill={index === active ? "#2563eb" : "#fff"}
                initial={{ opacity: 0 }}
                key={data[index].label}
                stroke="#2563eb"
                strokeWidth={2.5}
                transition={{ delay: reduceMotion ? 0 : 0.2 + index * 0.1, duration: 0.3 }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1 }}
              />
            ))}
          </svg>
          <div className="mt-2 flex justify-between font-mono text-[11px] text-slate-400">
            {data.map((item, index) => (
              <span className={index === active ? "text-slate-900" : ""} key={item.label}>
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
