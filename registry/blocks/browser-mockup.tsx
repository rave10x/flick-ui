"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const TABS = [
  { id: "home", label: "Home", path: "/" },
  { id: "pricing", label: "Pricing", path: "/pricing" },
  { id: "work", label: "Work", path: "/work" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const TONES = ["from-blue-500 to-indigo-700", "from-teal-500 to-emerald-700", "from-amber-500 to-orange-700", "from-rose-500 to-pink-700"];

const PLANS = [
  { name: "Starter", price: 19, note: "One site" },
  { name: "Studio", price: 49, note: "Five sites", featured: true },
  { name: "Agency", price: 99, note: "Unlimited" },
];

const Photo = ({ index, src }: { index: number; src?: string }) =>
  src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt="" className="size-full object-cover transition-transform duration-500 group-hover:scale-110" draggable={false} loading="lazy" src={src} />
  ) : (
    <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
  );

/** A browser window whose tabs really switch pages. The address bar types the new path and a load bar runs across the top. */
export default function BrowserMockup({ images = [] }: { images?: string[] }) {
  const [tab, setTab] = useState<TabId>("home");
  const [yearly, setYearly] = useState(false);
  const current = TABS.find((item) => item.id === tab) ?? TABS[0];

  return (
    <section className="[background-image:linear-gradient(#34312b17_1px,transparent_1px),linear-gradient(90deg,#34312b17_1px,transparent_1px)] [background-size:24px_24px] bg-slate-100 px-4 py-16 text-slate-900 sm:px-6 sm:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-blue-600 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Click through the whole site</h2>
      </div>

      <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_40px_80px_-40px_rgb(15_23_42/0.45)]">
        <div className="flex items-end gap-1 bg-slate-200/70 px-3 pt-2.5">
          <div className="mr-3 mb-2.5 flex gap-1.5">
            {["bg-red-400", "bg-amber-400", "bg-emerald-400"].map((color) => (
              <span className={`size-2.5 rounded-full ${color}`} key={color} />
            ))}
          </div>
          {TABS.map((item) => (
            <button
              className={`relative cursor-pointer rounded-t-lg px-4 py-2 text-xs font-medium ${tab === item.id ? "text-slate-900" : "text-slate-500 hover:text-slate-700"}`}
              key={item.id}
              onClick={() => setTab(item.id)}
              type="button"
            >
              {tab === item.id && <motion.span className="absolute inset-0 rounded-t-lg bg-white" layoutId="browser-tab" transition={{ damping: 32, stiffness: 420, type: "spring" }} />}
              <span className="relative">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="relative flex items-center gap-3 border-b px-4 py-2">
          <svg aria-hidden className="size-4 text-slate-400" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M15 6l-6 6 6 6" />
          </svg>
          <div className="flex h-7 flex-1 items-center overflow-hidden rounded-full bg-slate-100 px-3 font-mono text-xs text-slate-500">
            <span className="mr-0.5">🔒 lumen.studio</span>
            <AnimatePresence mode="popLayout">
              <motion.span animate={{ opacity: 1, y: 0 }} className="text-slate-900" exit={{ opacity: 0, y: -8 }} initial={{ opacity: 0, y: 8 }} key={current.path}>
                {current.path}
              </motion.span>
            </AnimatePresence>
          </div>
          <motion.span animate={{ scaleX: [0, 0.7, 1], opacity: [1, 1, 0] }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-blue-500" key={tab} transition={{ duration: 0.7, times: [0, 0.6, 1] }} />
        </div>

        <div className="relative h-[22rem] overflow-hidden sm:h-[24rem]">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div animate={{ opacity: 1, y: 0 }} className="absolute inset-0 p-6 sm:p-8" exit={{ opacity: 0, y: -14 }} initial={{ opacity: 0, y: 14 }} key={tab} transition={{ duration: 0.35 }}>
              {tab === "home" && (
                <div className="grid h-full items-center gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-blue-600 uppercase">Lumen Studio</p>
                    <h3 className="mt-2 text-3xl leading-tight font-semibold tracking-[-0.03em]">Websites that feel alive</h3>
                    <p className="mt-3 text-sm text-slate-500">Design, build and launch in two weeks.</p>
                    <button className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 mt-5 cursor-pointer rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white" onClick={() => setTab("pricing")} type="button">
                      See pricing
                    </button>
                  </div>
                  <div className="group aspect-[4/3] overflow-hidden rounded-xl">
                    <Photo index={0} src={images[0]} />
                  </div>
                </div>
              )}
              {tab === "pricing" && (
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold tracking-tight">Simple pricing</h3>
                    <button aria-label="Yearly billing" aria-pressed={yearly} className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 flex cursor-pointer items-center gap-2 text-xs text-slate-500" onClick={() => setYearly((value) => !value)} type="button">
                      Yearly, save 20%
                      <span className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${yearly ? "bg-blue-600" : "bg-slate-300"}`}>
                        <motion.span animate={{ x: yearly ? 16 : 0 }} className="size-4 rounded-full bg-white shadow" transition={{ damping: 22, stiffness: 400, type: "spring" }} />
                      </span>
                    </button>
                  </div>
                  <div className="mt-5 grid flex-1 grid-cols-3 gap-3">
                    {PLANS.map((plan) => (
                      <div className={`flex flex-col justify-between rounded-xl border p-3 sm:p-4 ${plan.featured ? "border-blue-600 bg-blue-50" : ""}`} key={plan.name}>
                        <div>
                          <p className="text-sm font-semibold">{plan.name}</p>
                          <p className="text-xs text-slate-500">{plan.note}</p>
                        </div>
                        <p className="text-2xl font-semibold tracking-tight tabular-nums">
                          ${yearly ? Math.round(plan.price * 0.8) : plan.price}
                          <span className="text-xs font-normal text-slate-500">/mo</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {tab === "work" && (
                <div className="flex h-full flex-col">
                  <h3 className="text-xl font-semibold tracking-tight">Selected work</h3>
                  <div className="mt-4 grid flex-1 grid-cols-2 gap-3">
                    {[1, 2, 3, 4].map((slot) => (
                      <div className="group relative overflow-hidden rounded-xl" key={slot}>
                        <Photo index={slot} src={images[slot]} />
                        <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-slate-950/80 to-transparent p-2 text-xs font-medium text-white transition-transform duration-300 group-hover:translate-y-0">
                          Project {slot}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
