"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useState } from "react";

interface Note {
  app: string;
  body: string;
  id: number;
  title: string;
}

const NOTES: Note[] = [
  { app: "Messages", body: "Are we still on for dinner at 8? I booked the corner table.", id: 1, title: "Ana" },
  { app: "Calendar", body: "Design review starts in 15 minutes in Studio B.", id: 2, title: "Up next" },
  { app: "Delivery", body: "Your parcel is two stops away. Arriving in about 12 minutes.", id: 3, title: "Courier" },
];

const APPS = ["#f43f5e", "#f59e0b", "#22c55e", "#38bdf8", "#a855f7", "#14b8a6", "#ec4899", "#64748b", "#84cc16", "#f97316", "#6366f1", "#0ea5e9"];

const Row = ({ note, onDismiss }: { note: Note; onDismiss: () => void }) => {
  const [open, setOpen] = useState(false);
  const x = useMotionValue(0);
  const fade = useTransform(x, [-140, 0], [0, 1]);
  return (
    <motion.li
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="relative"
      exit={{ height: 0, marginBottom: 0, opacity: 0 }}
      initial={{ opacity: 0, scale: 0.94, y: 30 }}
      layout
      transition={{ damping: 22, delay: note.id * 0.09, stiffness: 240, type: "spring" }}
    >
      <motion.div
        className="cursor-grab touch-pan-y rounded-2xl bg-white/25 p-3 text-left text-white backdrop-blur-xl active:cursor-grabbing"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={{ left: 0.6, right: 0.05 }}
        onClick={() => setOpen((value) => !value)}
        onDragEnd={(_, info) => {
          if (info.offset.x < -90) {
            onDismiss();
          }
        }}
        style={{ opacity: fade, x }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-center justify-between text-[10px] tracking-wide text-white/70 uppercase"><span>{note.app}</span><span>now</span></div>
        <p className="mt-1 text-sm font-semibold">{note.title}</p>
        <motion.p animate={{ height: open ? "auto" : 18 }} className="overflow-hidden text-[13px] leading-snug text-white/85" initial={false}>{note.body}</motion.p>
      </motion.div>
    </motion.li>
  );
};

/** A phone you can unlock. Swipe notifications away, tap one to read it, flip the torch, then drag the bar up to open the home screen. */
export default function LockScreenMockup({ bare = false, wallpaper }: { bare?: boolean; wallpaper?: string }) {
  const reduceMotion = useReducedMotion();
  const [notes, setNotes] = useState(NOTES);
  const [locked, setLocked] = useState(true);
  const [torch, setTorch] = useState(false);
  const y = useMotionValue(0);
  const scale = useTransform(y, [-200, 0], [1.14, 1]);
  const blur = useTransform(y, [-200, 0], ["blur(14px)", "blur(0px)"]);
  const lift = useTransform(y, [-200, 0], [0, 1]);

  return (
    <section className={bare ? "" : "[background-image:radial-gradient(ellipse_at_50%_40%,#8357b34d,transparent_70%)] overflow-hidden bg-slate-900 px-4 py-16 text-white sm:py-24"}>
      {!bare && (
<div className="mx-auto mb-8 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-sky-300 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Swipe up to unlock</h2>
        <p className="mt-2 text-sm text-white/55">Swipe a notification left, tap one to expand, press the torch.</p>
      </div>
      )}

      <div className="mx-auto w-[280px]">
        <motion.div animate={{ boxShadow: torch ? "0 0 90px 10px rgb(253 224 71 / 0.35), 0 40px 80px -30px rgb(0 0 0 / 0.9)" : "0 40px 80px -30px rgb(0 0 0 / 0.9)" }} className="relative h-[580px] overflow-hidden rounded-[46px] border-[8px] border-slate-700 bg-black">
          <motion.div className="absolute inset-0" style={{ filter: blur, scale }}>
            {wallpaper ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" className="size-full object-cover" draggable={false} src={wallpaper} />
            ) : (
              <div className="size-full bg-gradient-to-br from-indigo-500 via-sky-500 to-emerald-400" />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
          </motion.div>
          <div className="absolute top-2.5 left-1/2 z-40 h-6 w-20 -translate-x-1/2 rounded-full bg-black" />

          <AnimatePresence initial={false} mode="wait">
            {locked ? (
              <motion.div animate={{ opacity: 1 }} className="absolute inset-0 z-20" exit={{ opacity: 0, scale: 1.05 }} key="lock" style={{ opacity: lift }}>
                <div className="pt-14 text-center">
                  <p className="text-sm font-medium text-white/80">Tuesday, 15 December</p>
                  <p className="text-[76px] leading-none font-semibold tracking-tight">9:41</p>
                </div>
                <ul className="mt-5 space-y-2 px-3.5">
                  <AnimatePresence initial>
                    {notes.map((note) => (
                      <Row key={note.id} note={note} onDismiss={() => setNotes((current) => current.filter((item) => item.id !== note.id))} />
                    ))}
                  </AnimatePresence>
                </ul>
                {notes.length === 0 && (
                  <button className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 mx-auto mt-6 block cursor-pointer rounded-full bg-white/20 px-4 py-1.5 text-xs backdrop-blur" onClick={() => setNotes(NOTES)} type="button">Bring notifications back</button>
                )}
                <div className="absolute inset-x-8 bottom-16 flex justify-between">
                  <motion.button aria-label="Torch" aria-pressed={torch} className="grid size-11 cursor-pointer place-items-center rounded-full backdrop-blur" onClick={() => setTorch((value) => !value)} style={{ background: torch ? "#fde047" : "rgb(255 255 255 / 0.25)", color: torch ? "#422006" : "#fff" }} type="button" whileTap={{ scale: 0.88 }}>
                    <svg className="size-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 2h8l-1.5 6h-5zM9 9h6v3l-1 1v9h-4v-9l-1-1z" /></svg>
                  </motion.button>
                  <button aria-label="Camera" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 grid size-11 cursor-pointer place-items-center rounded-full bg-white/25 backdrop-blur" type="button">
                    <svg className="size-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect height="13" rx="3" width="20" x="2" y="7" /><circle cx="12" cy="13.5" r="3.5" /></svg>
                  </button>
                </div>
                <motion.div
                  className="absolute inset-x-0 bottom-0 z-30 flex h-16 cursor-grab touch-none items-end justify-center pb-2 active:cursor-grabbing"
                  drag="y"
                  dragConstraints={{ bottom: 0, top: 0 }}
                  dragElastic={{ bottom: 0, top: 0.9 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.y < -110) {
                      setLocked(false);
                      y.set(0);
                    }
                  }}
                  style={{ y }}
                >
                  <motion.span animate={reduceMotion ? undefined : { opacity: [0.5, 1, 0.5] }} className="h-1.5 w-32 rounded-full bg-white" transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }} />
                </motion.div>
              </motion.div>
            ) : (
              <motion.div animate={{ opacity: 1 }} className="absolute inset-0 z-20 px-5 pt-16" exit={{ opacity: 0 }} initial={{ opacity: 0 }} key="home">
                <div className="grid grid-cols-4 gap-x-4 gap-y-5">
                  {APPS.map((color, index) => (
                    <motion.button aria-label={`App ${index + 1}`} animate={{ opacity: 1, scale: 1 }} className="aspect-square cursor-pointer rounded-2xl shadow-lg" initial={{ opacity: 0, scale: 0.4 }} key={color} style={{ background: color }} transition={{ damping: 14, delay: index * 0.04, stiffness: 280, type: "spring" }} type="button" whileHover={{ y: -3 }} whileTap={{ scale: 0.88 }} />
                  ))}
                </div>
                <button className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 absolute inset-x-0 bottom-3 mx-auto block w-fit cursor-pointer rounded-full bg-white/25 px-4 py-1.5 text-xs backdrop-blur" onClick={() => setLocked(true)} type="button">Lock</button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
