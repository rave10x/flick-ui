"use client";

import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { useRef, useState } from "react";

export interface Track {
  artist: string;
  length: number;
  src?: string;
  title: string;
}

const TRACKS: Track[] = [
  { artist: "Nora Lindqvist", length: 214, title: "Slow Light" },
  { artist: "The Paper Kites", length: 187, title: "Window Seat" },
  { artist: "Marlow", length: 241, title: "Low Tide" },
];

const TONES = ["from-sky-500 to-indigo-800", "from-amber-500 to-rose-700", "from-emerald-500 to-teal-800"];

/** Fixed pseudo-random heights, so server and client agree. */
const BARS = Array.from({ length: 36 }, (_, index) => 0.25 + 0.75 * Math.abs(Math.sin(index * 1.7) * Math.cos(index * 0.6)));

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** A music player that plays: the record spins, the tonearm drops, the waveform fills as time passes, and you can scrub it. */
export default function MusicPlayerMockup({ tracks = TRACKS }: { tracks?: Track[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const spin = useMotionValue(0);
  const speed = useRef(0);
  const track = tracks[index];

  useAnimationFrame((_, delta) => {
    // The record winds up and down instead of starting and stopping at full speed.
    speed.current += ((playing ? 1 : 0) - speed.current) * 0.04;
    spin.set(spin.get() + speed.current * 0.12 * delta);
    if (playing) {
      setTime((current) => {
        const next = current + delta / 1000;
        return next >= track.length ? 0 : next;
      });
    }
  });

  const choose = (next: number) => {
    setIndex((next + tracks.length) % tracks.length);
    setTime(0);
    setPlaying(true);
  };
  const progress = time / track.length;

  return (
    <section className="bg-neutral-950 px-4 py-16 text-white sm:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-amber-300 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.04em]">Press play</h2>
      </div>

      <div className="mx-auto w-full max-w-sm rounded-[32px] border border-white/10 bg-gradient-to-b from-neutral-800 to-neutral-900 p-6 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
        <div className="relative mx-auto size-64">
          <motion.div className="absolute inset-0 overflow-hidden rounded-full border-4 border-neutral-950 bg-neutral-950 shadow-2xl" style={{ rotate: spin }}>
            <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 100 100">
              {[48, 44, 40, 36, 32, 28].map((radius) => (
                <circle cx="50" cy="50" fill="none" key={radius} r={radius} stroke="rgb(255 255 255 / 0.06)" strokeWidth="1.2" />
              ))}
              <path d="M50 2 A48 48 0 0 1 98 50" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="6" />
            </svg>
            <div className="absolute inset-[30%] overflow-hidden rounded-full border-2 border-neutral-950">
              {track.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="size-full object-cover" draggable={false} src={track.src} />
              ) : (
                <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
              )}
              <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-950" />
            </div>
          </motion.div>
          <svg aria-hidden className="pointer-events-none absolute -top-3 -right-5 h-44 w-24" viewBox="0 0 96 176">
            <motion.g animate={{ rotate: playing ? 18 : -6 }} style={{ originX: "78px", originY: "20px" }} transition={{ damping: 14, stiffness: 70, type: "spring" }}>
              <circle cx="78" cy="20" fill="#525252" r="12" />
              <circle cx="78" cy="20" fill="#a3a3a3" r="5" />
              <path d="M78 20 L70 118 L58 150" fill="none" stroke="#d4d4d4" strokeLinecap="round" strokeWidth="5" />
              <rect fill="#e5e5e5" height="22" rx="3" transform="rotate(14 58 150)" width="12" x="52" y="140" />
            </motion.g>
          </svg>
        </div>

        <div className="mt-6 text-center">
          <p className="text-lg font-semibold tracking-tight">{track.title}</p>
          <p className="text-sm text-white/55">{track.artist}</p>
        </div>

        <button
          aria-label="Seek"
          className="mt-5 flex h-12 w-full cursor-pointer items-center gap-[3px]"
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            setTime(((event.clientX - rect.left) / rect.width) * track.length);
          }}
          type="button"
        >
          {BARS.map((height, bar) => {
            const played = bar / BARS.length < progress;
            return (
              <motion.span
                animate={{ height: `${(playing ? height * (0.75 + 0.25 * Math.sin(time * 6 + bar)) : height * 0.7) * 100}%` }}
                className={`flex-1 rounded-full ${played ? "bg-amber-300" : "bg-white/25"}`}
                key={bar}
                transition={{ duration: 0.15 }}
              />
            );
          })}
        </button>
        <div className="mt-1 flex justify-between font-mono text-[11px] text-white/50 tabular-nums">
          <span>{clock(time)}</span>
          <span>{clock(track.length)}</span>
        </div>

        <div className="mt-3 flex items-center justify-center gap-6">
          <button aria-label="Previous track" className="cursor-pointer text-white/70 hover:text-white" onClick={() => choose(index - 1)} type="button">
            <svg className="size-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
          </button>
          <motion.button aria-label={playing ? "Pause" : "Play"} className="grid size-14 cursor-pointer place-items-center rounded-full bg-white text-neutral-900" onClick={() => setPlaying((value) => !value)} type="button" whileTap={{ scale: 0.92 }}>
            {playing ? (
              <svg className="size-6" fill="currentColor" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
            ) : (
              <svg className="size-6 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            )}
          </motion.button>
          <button aria-label="Next track" className="cursor-pointer text-white/70 hover:text-white" onClick={() => choose(index + 1)} type="button">
            <svg className="size-6" fill="currentColor" viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg>
          </button>
        </div>

        <ul className="mt-5 flex flex-col gap-1 border-t border-white/10 pt-3">
          {tracks.map((item, position) => (
            <li key={item.title}>
              <button className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm ${position === index ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5"}`} onClick={() => choose(position)} type="button">
                <span>{item.title}</span>
                <span className="font-mono text-xs tabular-nums">{clock(item.length)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
