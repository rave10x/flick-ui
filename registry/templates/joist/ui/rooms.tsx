"use client";

import { Clock, Users } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { Button, Reveal, SectionHead } from "./fx";
import { DAYS, HOURS, ROOMS, SITE } from "./site";

/** Deterministic "already booked" pattern so server and client agree. */
const booked = (day: number, room: number, hour: number) => ((day * 97 + room * 53 + hour * 31 + day * room * 7) % 100) < 36;

type Sel = { room: number; start: number; end: number } | null;

export function Rooms() {
  const [day, setDay] = useState(1);
  const [sel, setSel] = useState<Sel>(null);

  const grid = useMemo(() => ROOMS.map((_, r) => HOURS.map((h) => booked(day, r, h))), [day]);

  const pick = (room: number, h: number) => {
    if (grid[room][HOURS.indexOf(h)]) return;
    const free = (a: number, b: number) => HOURS.filter((x) => x >= a && x <= b).every((x) => !grid[room][HOURS.indexOf(x)]);
    setSel((s) => {
      if (s && s.room === room) {
        if (h === s.start && h === s.end) return null;
        if (h > s.end && free(s.end + 1, h)) return { ...s, end: h };
        if (h < s.start && free(h, s.start - 1)) return { ...s, start: h };
      }
      return { room, start: h, end: h };
    });
  };

  const hours = sel ? sel.end - sel.start + 1 : 0;
  const room = sel ? ROOMS[sel.room] : null;
  const total = room ? room.rate * hours : 0;
  const fmt = (n: number) => `${String(n).padStart(2, "0")}:00`;

  const request = () => {
    if (!sel || !room) return;
    const subject = encodeURIComponent(`Meeting room request: ${room.name}, ${DAYS[day]} ${fmt(sel.start)} to ${fmt(sel.end + 1)}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}`;
  };

  return (
    <section id="rooms" className="bg-surface">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-8">
        <SectionHead title={<>Book a meeting room <span className="cw-mark">in seconds</span></>} text="Choose a day, then tap the hours you need. Striped hours are already taken." />

        <Reveal className="mt-10">
          <div className="rounded-3xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] sm:p-6">
            <div role="tablist" aria-label="Day" className="relative mb-5 inline-grid grid-cols-5 gap-1 rounded-full bg-surface p-1 text-sm">
              {DAYS.map((d, i) => (
                <button key={d} role="tab" aria-selected={day === i} type="button" onClick={() => { setDay(i); setSel(null); }} className="relative rounded-full px-4 py-2 font-medium sm:px-5">
                  {day === i && <motion.span layoutId="rooms-day" className="absolute inset-0 rounded-full bg-foreground" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                  <span className={`relative ${day === i ? "text-background" : "text-muted-foreground"}`}>{d}</span>
                </button>
              ))}
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[720px]">
                <div className="grid grid-cols-[150px_repeat(9,1fr)] gap-1.5 pb-2 text-xs text-muted-foreground">
                  <span />
                  {HOURS.map((h) => <span key={h} className="text-center tabular-nums">{fmt(h)}</span>)}
                </div>
                {ROOMS.map((r, ri) => (
                  <div key={r.id} className="grid grid-cols-[150px_repeat(9,1fr)] items-center gap-1.5 py-1">
                    <div className="pr-2">
                      <p className="cw-display text-lg leading-tight">{r.name}</p>
                      <p className="flex items-center gap-1 text-xs text-muted-foreground"><Users size={13} />{r.seats} seats, ${r.rate} an hour</p>
                    </div>
                    {HOURS.map((h, hi) => {
                      const taken = grid[ri][hi];
                      const on = sel && sel.room === ri && h >= sel.start && h <= sel.end;
                      return (
                        <button
                          key={h}
                          type="button"
                          disabled={taken}
                          aria-pressed={!!on}
                          aria-label={`${r.name} at ${fmt(h)}${taken ? ", booked" : ""}`}
                          onClick={() => pick(ri, h)}
                          className={`h-12 rounded-xl border text-xs transition-all duration-200 ${taken ? "cw-stripes cursor-not-allowed border-border/60 opacity-70" : on ? "scale-[0.97] border-foreground bg-pop text-pop-ink" : "border-border hover:-translate-y-0.5 hover:border-foreground/50 hover:bg-surface"}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 min-h-[64px] rounded-2xl bg-surface p-4">
              <AnimatePresence mode="wait" initial={false}>
                {sel && room ? (
                  <motion.div key="sel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-wrap items-center justify-between gap-4">
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="cw-display text-xl">{room.name}</span>
                      <span className="flex items-center gap-1.5 text-muted-foreground"><Clock size={16} />{DAYS[day]} {fmt(sel.start)} to {fmt(sel.end + 1)} ({hours} {hours === 1 ? "hour" : "hours"})</span>
                    </p>
                    <div className="flex items-center gap-4">
                      <span className="cw-display text-2xl tabular-nums">${total}</span>
                      <Button variant="dark" className="h-11" onClick={request}>Request this room</Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="py-2 text-muted-foreground">No hours selected yet. Tap an open hour to start.</motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
