"use client";

import { motion } from "motion/react";
import { useState } from "react";

const DEVICES = {
  phone: { cols: 1, height: 400, label: "Phone", radius: 34, width: 210 },
  tablet: { cols: 2, height: 400, label: "Tablet", radius: 24, width: 340 },
  desktop: { cols: 3, height: 340, label: "Desktop", radius: 14, width: 540 },
} as const;

type Device = keyof typeof DEVICES;

const TONES = ["from-sky-500 to-blue-700", "from-emerald-500 to-teal-700", "from-amber-500 to-orange-700", "from-rose-500 to-pink-700", "from-violet-500 to-indigo-700", "from-lime-500 to-green-700"];

/** One small site shown in a phone, tablet and desktop frame. The frame resizes with a spring and the layout inside truly reflows. */
export default function DeviceSwitcher({
  eyebrow = "Interactive mock-up",
  heading = "Responsive, at a tap",
  images = [],
}: {
  eyebrow?: string;
  heading?: string;
  images?: string[];
}) {
  const [device, setDevice] = useState<Device>("desktop");
  const spec = DEVICES[device];
  const cards = device === "phone" ? 2 : device === "tablet" ? 4 : 6;

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#1459ca55,transparent_70%)] bg-slate-950 px-4 py-16 text-white sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-sky-300 uppercase">{eyebrow}</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">{heading}</h2>
        <div className="mt-6 inline-flex rounded-full border border-white/15 bg-white/5 p-1" role="tablist">
          {(Object.keys(DEVICES) as Device[]).map((id) => (
            <button
              aria-selected={device === id}
              className={`relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium ${device === id ? "text-slate-900" : "text-white/70"}`}
              key={id}
              onClick={() => setDevice(id)}
              role="tab"
              type="button"
            >
              {device === id && <motion.span className="absolute inset-0 rounded-full bg-white" layoutId="device-pill" transition={{ damping: 30, stiffness: 400, type: "spring" }} />}
              <span className="relative">{DEVICES[id].label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 flex h-[26rem] items-center justify-center">
        <motion.div
          animate={{ borderRadius: spec.radius, height: spec.height, width: spec.width }}
          className="max-w-full overflow-hidden border-[6px] border-slate-700 bg-white text-slate-900 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]"
          initial={false}
          transition={{ damping: 24, stiffness: 180, type: "spring" }}
        >
          <div className="flex items-center justify-between border-b px-4 py-2.5">
            <span className="text-sm font-semibold tracking-tight">Lumen</span>
            {device === "desktop" ? (
              <div className="flex gap-4 text-xs text-slate-500">
                <span>Work</span>
                <span>Journal</span>
                <span>About</span>
                <span className="font-medium text-slate-900">Contact</span>
              </div>
            ) : (
              <svg aria-hidden className="size-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </div>
          <div className="p-4">
            <h3 className="text-lg leading-tight font-semibold tracking-tight">Stories from the road</h3>
            <p className="mt-1 text-xs text-slate-500">Photographs, notes and small discoveries.</p>
            <div className="mt-4 grid gap-3" style={{ gridTemplateColumns: `repeat(${spec.cols}, minmax(0, 1fr))` }}>
              {Array.from({ length: cards }, (_, index) => (
                <motion.div className="aspect-[4/3] overflow-hidden rounded-lg" key={index} layout transition={{ damping: 26, stiffness: 220, type: "spring" }}>
                  {images[index % Math.max(images.length, 1)] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt="" className="size-full object-cover" draggable={false} loading="lazy" src={images[index % images.length]} />
                  ) : (
                    <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
