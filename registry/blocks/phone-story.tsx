"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const STEPS = [
  { text: "Browse places picked by people who live there.", title: "Find a trip" },
  { text: "Choose dates and pay with one press.", title: "Book in a tap" },
  { text: "Your boarding pass is waiting when you arrive.", title: "Board with a pass" },
];
const SECONDS = 4.2;

const TONES = ["from-sky-400 to-blue-700", "from-amber-400 to-orange-600", "from-emerald-400 to-teal-700"];

const Barcode = () => (
  <svg aria-hidden className="h-10 w-full" preserveAspectRatio="none" viewBox="0 0 120 32">
    {Array.from({ length: 38 }, (_, bar) => (
      <rect fill="#0f172a" height="32" key={bar} width={bar % 3 === 0 ? 2.4 : 1.2} x={bar * 3.1} />
    ))}
  </svg>
);

const Screen = ({ images, step }: { images: string[]; step: number }) => {
  if (step === 0) {
    return (
      <motion.div animate={{ opacity: 1 }} className="absolute inset-0 px-4 pt-12" exit={{ opacity: 0 }} initial={{ opacity: 0 }}>
        <p className="text-xs text-slate-500">Where to next?</p>
        <p className="text-xl font-semibold tracking-tight">Weekend escapes</p>
        <div className="mt-4 space-y-3">
          {["Kyoto", "Lisbon", "Cappadocia"].map((name, index) => (
            <motion.div animate={{ opacity: 1, y: 0 }} className="relative h-28 overflow-hidden rounded-2xl" initial={{ opacity: 0, y: 28 }} key={name} transition={{ damping: 20, delay: 0.1 + index * 0.12, stiffness: 180, type: "spring" }}>
              {images[index] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="size-full object-cover" draggable={false} src={images[index]} />
              ) : (
                <div className={`size-full bg-gradient-to-br ${TONES[index]}`} />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
              <p className="absolute bottom-2.5 left-3 text-sm font-semibold text-white">{name}</p>
              <p className="absolute right-3 bottom-2.5 text-xs text-white/80">from ${240 + index * 60}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  }
  if (step === 1) {
    return (
      <motion.div animate={{ opacity: 1 }} className="absolute inset-0" exit={{ opacity: 0 }} initial={{ opacity: 0 }}>
        <div className="absolute inset-x-0 top-0 h-[68%]">
          {images[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img alt="" className="size-full object-cover" draggable={false} src={images[0]} />
          ) : (
            <div className={`size-full bg-gradient-to-br ${TONES[0]}`} />
          )}
        </div>
        <motion.div animate={{ y: 0 }} className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-white p-5 shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652]" initial={{ y: 260 }} transition={{ damping: 22, delay: 0.15, stiffness: 160, type: "spring" }}>
          <p className="text-lg font-semibold tracking-tight">Kyoto · 3 nights</p>
          <p className="text-xs text-slate-500">12 – 15 Dec · 2 guests</p>
          <div className="mt-4 flex items-end justify-between">
            <p className="text-3xl font-semibold tabular-nums">$720</p>
            <motion.span animate={{ backgroundColor: ["#0f172a", "#0f172a", "#16a34a"], scale: [1, 0.94, 1] }} className="flex h-11 items-center rounded-full px-6 text-sm font-semibold text-white" transition={{ delay: 1.3, duration: 0.7, times: [0, 0.3, 1] }}>
              <motion.span animate={{ opacity: [1, 0] }} className="absolute" transition={{ delay: 1.55, duration: 0.2 }}>Book now</motion.span>
              <motion.span animate={{ opacity: [0, 1] }} initial={{ opacity: 0 }} transition={{ delay: 1.65, duration: 0.25 }}>Booked ✓</motion.span>
            </motion.span>
          </div>
        </motion.div>
      </motion.div>
    );
  }
  return (
    <motion.div animate={{ opacity: 1 }} className="absolute inset-0 bg-slate-100 px-4 pt-12" exit={{ opacity: 0 }} initial={{ opacity: 0 }}>
      <motion.div animate={{ opacity: 1, y: 0, rotate: 0 }} className="overflow-hidden rounded-3xl bg-white shadow-xl" initial={{ opacity: 0, y: 40, rotate: -3 }} transition={{ damping: 18, stiffness: 150, type: "spring" }}>
        <div className="bg-slate-900 p-4 text-white">
          <div className="flex items-center justify-between text-xs text-white/60"><span>Boarding pass</span><span>Gate 14</span></div>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-3xl font-semibold tracking-tight">LIS</p>
            <svg className="h-6 w-20" fill="none" viewBox="0 0 80 24">
              <motion.path animate={{ pathLength: 1 }} d="M2 18 C 24 2, 56 2, 78 18" initial={{ pathLength: 0 }} stroke="#38bdf8" strokeDasharray="3 4" strokeLinecap="round" strokeWidth="2" transition={{ delay: 0.3, duration: 1.2 }} />
              <motion.g animate={{ offsetDistance: "100%" }} initial={{ offsetDistance: "0%" }} style={{ offsetPath: "path('M2 18 C 24 2, 56 2, 78 18')", offsetRotate: "auto" }} transition={{ delay: 0.3, duration: 1.2 }}>
                <circle fill="#fff" r="3.2" />
              </motion.g>
            </svg>
            <p className="text-3xl font-semibold tracking-tight">KIX</p>
          </div>
        </div>
        <div className="relative space-y-3 border-t border-dashed p-4">
          <span className="absolute top-0 -left-2.5 size-5 -translate-y-1/2 rounded-full bg-slate-100" />
          <span className="absolute top-0 -right-2.5 size-5 -translate-y-1/2 rounded-full bg-slate-100" />
          <div className="flex justify-between text-xs"><div><p className="text-slate-400">Passenger</p><p className="font-medium">Maya Chen</p></div><div className="text-right"><p className="text-slate-400">Seat</p><p className="font-medium">12A</p></div></div>
          <Barcode />
        </div>
      </motion.div>
    </motion.div>
  );
};

/** A phone that walks through a booking on its own: browse, book, board. The steps beside it show where you are. */
export default function PhoneStory({ images = [] }: { images?: string[] }) {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduceMotion) {
      return;
    }
    const timer = setTimeout(() => setStep((current) => (current + 1) % STEPS.length), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [step, paused, reduceMotion]);

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#4b9ae13b,transparent_70%)] overflow-hidden bg-sky-50 px-6 py-16 text-slate-900 sm:py-24" onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-sky-700 uppercase">Animated mock-up</p>
          <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">From idea to gate in three taps</h2>
          <ol className="mt-8 space-y-2">
            {STEPS.map((item, index) => (
              <li key={item.title}>
                <button className={`relative w-full cursor-pointer overflow-hidden rounded-2xl p-4 text-left transition-colors ${index === step ? "bg-white shadow-sm" : "hover:bg-white/50"}`} onClick={() => setStep(index)} type="button">
                  <p className={`font-semibold ${index === step ? "text-slate-900" : "text-slate-500"}`}>{item.title}</p>
                  <AnimatePresence initial={false}>
                    {index === step && (
                      <motion.div animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} initial={{ height: 0, opacity: 0 }}>
                        <p className="pt-1 text-sm text-slate-500">{item.text}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  {index === step && !reduceMotion && (
                    <motion.span animate={{ width: paused ? undefined : "100%" }} className="absolute bottom-0 left-0 h-0.5 bg-sky-500" initial={{ width: "0%" }} key={`${step}-${paused}`} transition={{ duration: paused ? 0 : SECONDS, ease: "linear" }} />
                  )}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="mx-auto w-[270px]">
          <div className="relative h-[560px] overflow-hidden rounded-[44px] border-[7px] border-slate-300 bg-white shadow-[0_50px_80px_-40px_rgb(12_74_110/0.6)] ring-1 ring-slate-900/10">
            <div className="absolute top-2.5 left-1/2 z-30 h-5 w-[72px] -translate-x-1/2 rounded-full bg-slate-900" />
            <AnimatePresence initial={false} mode="wait">
              <Screen images={images} key={step} step={step} />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
