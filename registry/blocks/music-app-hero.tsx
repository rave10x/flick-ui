"use client";

import { motion } from "motion/react";
import { useState } from "react";

import MusicPlayerMockup from "./music-player-mockup";
import type { Track } from "./music-player-mockup";

interface Sleeve {
  bg: string;
  ink: string;
  lines: string[];
}

/** Each record gets its own paper colour, ink colour and a few lines that light up as it plays. */
const SLEEVES: Sleeve[] = [
  { bg: "#f3ebdd", ink: "#c2410c", lines: ["Morning comes in sideways", "and I let it, for once", "the kettle, the radio, the dust", "turning gold above the sink", "nobody asks me where I'm going"] },
  { bg: "#e6ecdf", ink: "#14532d", lines: ["Take the window seat", "watch the fields go by", "everything is moving slowly", "when you're not in a hurry", "we'll get there when we get there"] },
  { bg: "#e1e7ef", ink: "#1e3a8a", lines: ["The tide goes out", "and leaves the whole bay glass", "small shells, a rope, a shoe", "the evening folds its hands", "low, low, and then it's dark"] },
];

const DEFAULT_TRACKS: Track[] = [
  { artist: "Nora Lindqvist", length: 214, title: "Slow Light" },
  { artist: "The Paper Kites", length: 187, title: "Window Seat" },
  { artist: "Marlow", length: 241, title: "Low Tide" },
];

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/**
 * An editorial landing hero. The track title is set at poster size and changes with the record, the paper and ink change colour,
 * the lyrics light up in time, and the player sits on top of the type instead of beside it.
 */
export default function MusicAppHero({ tracks = DEFAULT_TRACKS }: { tracks?: Track[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const track = tracks[index];
  const sleeve = SLEEVES[index % SLEEVES.length];
  const activeLine = Math.min(sleeve.lines.length - 1, Math.floor((time / track.length) * sleeve.lines.length * 6) % sleeve.lines.length);
  const words = track.title.toUpperCase().split(" ");
  const longest = Math.max(...words.map((word) => word.length));

  return (
    <motion.section animate={{ backgroundColor: sleeve.bg }} className="relative overflow-hidden [background-image:radial-gradient(ellipse_at_75%_55%,#ffffff38,transparent_65%)] px-5 pt-6 pb-14 sm:px-8" initial={false} style={{ color: sleeve.ink }} transition={{ duration: 0.9 }}>
      <div className="mx-auto max-w-[1360px]">
        <div className="flex items-center justify-between border-b pb-3 font-mono text-[11px] tracking-[0.2em] uppercase" style={{ borderColor: `${sleeve.ink}55` }}>
          <span>Kiln Records · Listening room</span>
          <span className="hidden sm:inline">Side A — {String(tracks.length).padStart(2, "0")} tracks</span>
          <span>N° 14</span>
        </div>

        <h2 aria-label={track.title} className="mt-6 leading-[0.8] font-black tracking-[-0.065em]" style={{ fontSize: `min(17.5rem, calc(90vw / ${Math.max(longest, 4) * 0.88}))` }}>
          {words.map((word, wordIndex) => (
            <span aria-hidden className="block overflow-hidden pb-[0.06em] whitespace-nowrap" key={`${index}-${word}-${wordIndex}`}>
              {word.split("").map((letter, letterIndex) => (
                <motion.span animate={{ y: "0%" }} className="inline-block" initial={{ y: "105%" }} key={letterIndex} transition={{ damping: 24, delay: wordIndex * 0.12 + letterIndex * 0.035, stiffness: 190, type: "spring" }}>
                  {letter}
                </motion.span>
              ))}
            </span>
          ))}
        </h2>

        <div className="relative z-10 mt-10 grid gap-10 lg:grid-cols-12 lg:items-start [&>*]:min-w-0">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase opacity-70">Index</p>
            <ol className="mt-3 border-t" style={{ borderColor: `${sleeve.ink}55` }}>
              {tracks.map((item, position) => {
                const active = position === index;
                return (
                  <li className="border-b" key={item.title} style={{ borderColor: `${sleeve.ink}55` }}>
                    <button
                      className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 group relative flex w-full cursor-pointer items-baseline gap-4 py-3 text-left"
                      onClick={() => {
                        setIndex(position);
                        setTime(0);
                        setPlaying(true);
                      }}
                      type="button"
                    >
                      <span className="w-7 font-mono text-xs opacity-60">{String(position + 1).padStart(2, "0")}</span>
                      <span className={`relative font-serif text-[1.7rem] leading-none italic transition-opacity ${active ? "" : "opacity-45 group-hover:opacity-100"}`}>
                        {item.title}
                        <motion.span animate={{ scaleX: active ? 1 : 0 }} className="absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-current" initial={false} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} />
                      </span>
                      <span className="ml-auto font-mono text-xs tabular-nums opacity-60">{clock(item.length)}</span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <ul className="mt-8 space-y-1.5 font-serif text-[1.35rem] leading-tight italic">
              {sleeve.lines.map((line, position) => (
                <motion.li animate={{ opacity: playing ? (position === activeLine ? 1 : 0.28) : 0.4, x: playing && position === activeLine ? 10 : 0 }} className="relative" key={`${index}-${line}`} transition={{ damping: 22, stiffness: 200, type: "spring" }}>
                  {playing && position === activeLine && <motion.span className="absolute top-[0.55em] -left-5 size-2 rounded-full bg-current" layoutId="lyric-dot" />}
                  {line}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="relative lg:col-span-5 lg:col-start-8 lg:-mt-[min(15rem,16vw)]">
            <p className="mb-3 hidden font-mono text-[11px] tracking-[0.2em] uppercase opacity-70 lg:block">Fig. 1 — The record turns at 33⅓</p>
            <motion.div animate={{ rotate: playing ? 0 : 1.6 }} className="origin-bottom text-white shadow-[16px_16px_0_rgb(0_0_0/0.12)]" style={{ borderRadius: 40 }} transition={{ damping: 14, stiffness: 90, type: "spring" }}>
              <MusicPlayerMockup bare index={index} onIndexChange={(value) => { setIndex(value); setTime(0); }} onPlayingChange={setPlaying} onTime={setTime} playing={playing} tracks={tracks} />
            </motion.div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between border-t pt-3 font-mono text-[11px] tracking-[0.2em] uppercase" style={{ borderColor: `${sleeve.ink}55` }}>
          <span>Free to use · generated live in your browser</span>
          <motion.span animate={{ x: playing ? 0 : [0, 6, 0] }} transition={{ duration: 1.4, repeat: playing ? 0 : Number.POSITIVE_INFINITY }}>{playing ? "Now playing" : "Press play →"}</motion.span>
        </div>
      </div>
    </motion.section>
  );
}
