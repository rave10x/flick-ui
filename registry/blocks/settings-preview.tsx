"use client";

import { motion } from "motion/react";
import { useState } from "react";

const ACCENTS = [
  { id: "blue", value: "#2563eb" },
  { id: "violet", value: "#7c3aed" },
  { id: "emerald", value: "#059669" },
  { id: "orange", value: "#ea580c" },
  { id: "rose", value: "#e11d48" },
];

/** Change the settings on the left and the card on the right follows: accent, corner radius, density and dark mode. */
export default function SettingsPreview({ avatar }: { avatar?: string }) {
  const [accent, setAccent] = useState(ACCENTS[0].value);
  const [radius, setRadius] = useState(20);
  const [cozy, setCozy] = useState(true);
  const [dark, setDark] = useState(false);

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:22px_22px] bg-slate-100 px-4 py-16 text-slate-900 sm:px-6 sm:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-slate-500 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Make it yours</h2>
      </div>

      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-[320px_1fr]">
        <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6">
          <div>
            <p className="text-sm font-semibold">Accent</p>
            <div className="mt-3 flex gap-2.5">
              {ACCENTS.map((item) => (
                <button aria-label={item.id} aria-pressed={accent === item.value} className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 relative size-8 cursor-pointer rounded-full" key={item.id} onClick={() => setAccent(item.value)} style={{ background: item.value }} type="button">
                  {accent === item.value && <motion.span className="absolute -inset-1 rounded-full border-2" layoutId="accent-ring" style={{ borderColor: item.value }} transition={{ damping: 26, stiffness: 400, type: "spring" }} />}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm">
              <label className="font-semibold" htmlFor="settings-radius">Corner radius</label>
              <span className="text-slate-500 tabular-nums">{radius}px</span>
            </div>
            <input className="mt-3 w-full cursor-pointer" id="settings-radius" max={32} min={0} onChange={(event) => setRadius(Number(event.target.value))} style={{ accentColor: accent }} type="range" value={radius} />
          </div>
          <div>
            <p className="text-sm font-semibold">Density</p>
            <div className="mt-3 inline-flex rounded-full bg-slate-100 p-1">
              {[true, false].map((value) => (
                <button className={`relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium ${cozy === value ? "text-slate-900" : "text-slate-500"}`} key={String(value)} onClick={() => setCozy(value)} type="button">
                  {cozy === value && <motion.span className="absolute inset-0 rounded-full bg-white shadow-sm" layoutId="density-pill" transition={{ damping: 30, stiffness: 400, type: "spring" }} />}
                  <span className="relative">{value ? "Cozy" : "Compact"}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Dark mode</p>
            <button aria-label="Dark mode" aria-pressed={dark} className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 flex h-7 w-12 cursor-pointer items-center rounded-full p-0.5 transition-colors" onClick={() => setDark((value) => !value)} style={{ background: dark ? accent : "#cbd5e1" }} type="button">
              <motion.span animate={{ x: dark ? 20 : 0 }} className="size-6 rounded-full bg-white shadow" transition={{ damping: 22, stiffness: 400, type: "spring" }} />
            </button>
          </div>
        </div>

        <div className="grid place-items-center rounded-3xl border border-slate-200 bg-[radial-gradient(circle,rgb(148_163_184/0.3)_1px,transparent_1px)] [background-size:18px_18px] p-6">
          <motion.div
            animate={{ backgroundColor: dark ? "#0f172a" : "#ffffff", borderRadius: radius, color: dark ? "#f8fafc" : "#0f172a", padding: cozy ? 28 : 16 }}
            className="w-full max-w-xs shadow-[0_30px_60px_-30px_rgb(15_23_42/0.5)]"
            layout
            transition={{ damping: 26, stiffness: 220, type: "spring" }}
          >
            <div className="flex items-center gap-3">
              {avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="size-12 object-cover" draggable={false} src={avatar} style={{ borderRadius: Math.min(radius, 24) }} />
              ) : (
                <span className="size-12" style={{ background: accent, borderRadius: Math.min(radius, 24) }} />
              )}
              <div>
                <p className="font-semibold">Maya Chen</p>
                <p className="text-sm opacity-60">Product designer</p>
              </div>
            </div>
            <div className={`grid grid-cols-3 text-center ${cozy ? "mt-6 gap-3" : "mt-3 gap-1.5"}`}>
              {[["128", "Projects"], ["4.9", "Rating"], ["12k", "Fans"]].map(([value, label]) => (
                <div key={label}>
                  <p className="text-lg font-semibold tabular-nums" style={{ color: accent }}>{value}</p>
                  <p className="text-xs opacity-60">{label}</p>
                </div>
              ))}
            </div>
            <motion.button animate={{ backgroundColor: accent, borderRadius: Math.max(radius - 6, 4) }} className={`w-full cursor-pointer text-sm font-semibold text-white ${cozy ? "mt-6 h-11" : "mt-3 h-9"}`} type="button" whileTap={{ scale: 0.97 }}>
              Follow
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
