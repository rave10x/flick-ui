"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const YEAR = 2026;
const MONTHS = [11, 0]; // December 2026, January 2027
const NAMES = ["December 2026", "January 2027"];
const SLOTS = ["09:00", "10:30", "13:00", "14:30", "16:00", "17:30"];
const WEEK = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

/** Mondays to Fridays are open, except for a few days that are already full. */
const unavailable = (month: number, day: number, weekday: number) => weekday === 0 || weekday === 6 || (month === 11 && [8, 15, 24, 25].includes(day)) || (month === 0 && day === 1);

/** A booking widget that works end to end: pick a day, pick a time, confirm, and a ticket prints with the details. */
export default function BookingCalendar() {
  const [month, setMonth] = useState(0);
  const [day, setDay] = useState<number | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const monthIndex = MONTHS[month];
  const year = monthIndex === 0 ? YEAR + 1 : YEAR;
  const offset = (new Date(year, monthIndex, 1).getDay() + 6) % 7;
  const length = new Date(year, monthIndex + 1, 0).getDate();
  const cells = [...Array.from({ length: offset }, () => 0), ...Array.from({ length }, (_, index) => index + 1)];
  const dayName = day ? new Date(year, monthIndex, day).toLocaleDateString("en-GB", { day: "numeric", month: "long", weekday: "long" }) : "";

  const reset = () => {
    setDay(null);
    setSlot(null);
    setConfirmed(false);
  };

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:20px_20px] bg-amber-50 px-4 py-16 text-stone-900 sm:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-amber-700 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Book a studio visit</h2>
      </div>

      <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-amber-900/10 bg-white shadow-[0_40px_80px_-50px_rgb(120_53_15/0.5)]">
        <AnimatePresence initial={false} mode="wait">
          {confirmed ? (
            <motion.div animate={{ opacity: 1, y: 0 }} className="grid place-items-center px-6 py-12" exit={{ opacity: 0 }} initial={{ opacity: 0, y: 20 }} key="ticket">
              <div className="relative w-full max-w-xs overflow-hidden rounded-2xl bg-stone-900 text-white">
                <div className="p-6 text-center">
                  <svg className="mx-auto size-14" viewBox="0 0 56 56">
                    <motion.circle animate={{ pathLength: 1 }} cx="28" cy="28" fill="none" initial={{ pathLength: 0 }} r="24" stroke="#fbbf24" strokeWidth="3.5" transition={{ duration: 0.6 }} />
                    <motion.path animate={{ pathLength: 1 }} d="M17 29 L25 37 L40 20" fill="none" initial={{ pathLength: 0 }} stroke="#fbbf24" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" transition={{ delay: 0.5, duration: 0.4 }} />
                  </svg>
                  <p className="mt-4 text-lg font-semibold">You are booked</p>
                  <p className="mt-1 text-sm text-white/60">Studio visit · 45 minutes</p>
                </div>
                <div className="relative border-t border-dashed border-white/25 p-6">
                  <span className="absolute top-0 -left-3 size-6 -translate-y-1/2 rounded-full bg-white" />
                  <span className="absolute top-0 -right-3 size-6 -translate-y-1/2 rounded-full bg-white" />
                  <p className="font-mono text-xs tracking-widest text-white/50 uppercase">Date</p>
                  <p className="text-base font-medium">{dayName}</p>
                  <p className="mt-3 font-mono text-xs tracking-widest text-white/50 uppercase">Time</p>
                  <p className="text-base font-medium">{slot}</p>
                </div>
              </div>
              <button className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 mt-6 cursor-pointer text-sm font-medium text-amber-700" onClick={reset} type="button">Book another time</button>
            </motion.div>
          ) : (
            <motion.div animate={{ opacity: 1 }} className="grid md:grid-cols-[1.2fr_1fr]" exit={{ opacity: 0 }} initial={{ opacity: 0 }} key="picker">
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{NAMES[month]}</p>
                  <div className="flex gap-1">
                    {[0, 1].map((target) => (
                      <button aria-label={target ? "Next month" : "Previous month"} className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 grid size-8 cursor-pointer place-items-center rounded-full hover:bg-stone-100 disabled:opacity-30" disabled={month === target} key={target} onClick={() => { setMonth(target); reset(); }} type="button">
                        <svg className="size-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" viewBox="0 0 24 24">
                          <path d={target ? "M9 6l6 6-6 6" : "M15 6l-6 6 6 6"} />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-stone-400">
                  {WEEK.map((name) => (
                    <span key={name}>{name}</span>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-7 gap-1">
                  {cells.map((value, index) => {
                    if (!value) {
                      return <span key={`blank-${index}`} />;
                    }
                    const weekday = new Date(year, monthIndex, value).getDay();
                    const off = unavailable(monthIndex, value, weekday);
                    const active = day === value;
                    return (
                      <button
                        className={`relative aspect-square cursor-pointer rounded-full text-sm tabular-nums transition-colors ${off ? "cursor-not-allowed text-stone-300 line-through" : active ? "text-white" : "hover:bg-amber-100"}`}
                        disabled={off}
                        key={value}
                        onClick={() => { setDay(value); setSlot(null); }}
                        type="button"
                      >
                        {active && <motion.span className="absolute inset-0 rounded-full bg-stone-900" layoutId="booking-day" transition={{ damping: 28, stiffness: 400, type: "spring" }} />}
                        <span className="relative">{value}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t bg-stone-50 p-6 sm:p-8 md:border-t-0 md:border-l">
                <p className="text-sm font-semibold">{day ? dayName : "Pick a day"}</p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <AnimatePresence mode="popLayout">
                    {day &&
                      SLOTS.map((time, index) => (
                        <motion.button
                          animate={{ opacity: 1, y: 0 }}
                          className={`h-10 cursor-pointer rounded-xl border text-sm font-medium tabular-nums transition-colors ${slot === time ? "border-stone-900 bg-stone-900 text-white" : "bg-white hover:border-stone-400"}`}
                          exit={{ opacity: 0 }}
                          initial={{ opacity: 0, y: 10 }}
                          key={`${day}-${time}`}
                          onClick={() => setSlot(time)}
                          transition={{ delay: index * 0.04 }}
                          type="button"
                        >
                          {time}
                        </motion.button>
                      ))}
                  </AnimatePresence>
                </div>
                {!day && <p className="mt-2 text-sm text-stone-500">Available times appear here.</p>}
                <motion.button
                  className="mt-6 h-11 w-full cursor-pointer rounded-full bg-amber-500 text-sm font-semibold text-stone-900 disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-400"
                  disabled={!day || !slot}
                  onClick={() => setConfirmed(true)}
                  type="button"
                  whileTap={{ scale: 0.97 }}
                >
                  Confirm booking
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
