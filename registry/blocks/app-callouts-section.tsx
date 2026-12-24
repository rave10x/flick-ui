"use client";

import { motion } from "motion/react";
import { useState } from "react";

import LockScreenMockup from "./lock-screen-mockup";

const LEFT = [
  { text: "Priority messages float to the top and stay out of your way.", title: "Smart notifications" },
  { text: "Swipe up once. Nothing to type, nothing to remember.", title: "One-swipe unlock" },
];
const RIGHT = [
  { text: "A torch and camera one press away from the lock screen.", title: "Quick actions" },
  { text: "Tap to read the whole message without opening the app.", title: "Peek and reply" },
];

const Callout = ({ align, index, item }: { align: "left" | "right"; index: number; item: { text: string; title: string } }) => {
  const [hover, setHover] = useState(false);
  return (
    <motion.div
      className={`relative max-w-[260px] ${align === "right" ? "text-left lg:ml-6" : "text-left lg:mr-6 lg:text-right"}`}
      initial={{ opacity: 0, x: align === "left" ? -30 : 30 }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      transition={{ delay: 0.15 + index * 0.15, duration: 0.6 }}
      viewport={{ once: true }}
      whileInView={{ opacity: 1, x: 0 }}
    >
      <div className={`flex items-center gap-3 ${align === "left" ? "lg:flex-row-reverse" : ""}`}>
        <span className="relative grid size-9 shrink-0 place-items-center">
          <motion.span animate={{ opacity: hover ? 0.5 : 0, scale: hover ? 1.6 : 1 }} className="absolute inset-0 rounded-full bg-sky-400/40" />
          <span className="relative size-3 rounded-full bg-sky-400" />
        </span>
        <p className="text-lg font-semibold tracking-tight">{item.title}</p>
      </div>
      <p className="mt-1 text-sm text-white/55">{item.text}</p>
      <svg aria-hidden className={`absolute top-[18px] hidden h-px w-24 lg:block ${align === "left" ? "left-full ml-3" : "right-full mr-3"}`} preserveAspectRatio="none" viewBox="0 0 96 2">
        <motion.line initial={{ pathLength: 0 }} stroke="rgb(56 189 248 / 0.6)" strokeDasharray="3 4" transition={{ delay: 0.5 + index * 0.15, duration: 0.8 }} viewport={{ once: true }} whileInView={{ pathLength: 1 }} x1={align === "left" ? 0 : 96} x2={align === "left" ? 96 : 0} y1="1" y2="1" />
      </svg>
    </motion.div>
  );
};

/** Product section: a phone that works in the middle, with feature callouts either side joined to it by lines that draw in. */
export default function AppCalloutsSection({ wallpaper }: { wallpaper?: string }) {
  return (
    <section className="[background-image:radial-gradient(ellipse_at_72%_40%,#4173fd42,transparent_70%)] overflow-hidden bg-slate-900 px-6 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-sky-300 uppercase">The lock screen, rebuilt</p>
        <h2 className="mt-4 text-[clamp(2.25rem,1.4rem+4vw,4rem)] leading-[1.02] font-semibold tracking-[-0.052em] text-balance">Everything you need, before you unlock</h2>
      </div>
      <div className="mx-auto mt-12 grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_auto_1fr] [&>*]:min-w-0">
        <div className="order-2 flex flex-col items-start gap-10 lg:order-1 lg:items-end">
          {LEFT.map((item, index) => (
            <Callout align="left" index={index} item={item} key={item.title} />
          ))}
        </div>
        <div className="order-1 lg:order-2">
          <LockScreenMockup bare wallpaper={wallpaper} />
        </div>
        <div className="order-3 flex flex-col items-start gap-10">
          {RIGHT.map((item, index) => (
            <Callout align="right" index={index + 2} item={item} key={item.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
