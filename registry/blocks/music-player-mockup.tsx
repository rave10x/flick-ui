"use client";

import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";

export interface Track {
  artist: string;
  /** Cover image. */
  cover?: string;
  length: number;
  /** An audio file to play. Leave it out and the track is generated live in the browser. */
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


/* ---- Free music: three original pieces made live with the Web Audio API. No files, no licences, works offline. ---- */

interface Piece {
  arp: number[];
  bass: boolean;
  bpm: number;
  drums: boolean;
  progression: [number, "maj" | "min"][];
  root: number;
}

const PIECES: Piece[] = [
  { arp: [0, -1, 1, -1, 2, -1, 1, -1, 0, -1, 2, -1, 1, -1, 2, 1], bass: true, bpm: 72, drums: false, progression: [[0, "min"], [-4, "maj"], [3, "maj"], [-2, "maj"]], root: 57 },
  { arp: [0, 1, 2, 1, 0, 1, 2, 3, 0, 1, 2, 1, 2, 1, 0, 1], bass: true, bpm: 92, drums: true, progression: [[0, "maj"], [-3, "min"], [-7, "maj"], [-5, "maj"]], root: 60 },
  { arp: [2, -1, -1, 1, -1, -1, 0, -1, 2, -1, -1, 1, -1, 2, -1, -1], bass: false, bpm: 64, drums: false, progression: [[0, "min"], [5, "maj"], [3, "maj"], [-2, "maj"]], root: 55 },
];

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

const createEngine = () => {
  const AudioCtor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtor();
  const master = ctx.createGain();
  master.gain.value = 0;
  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 3200;
  const echo = ctx.createDelay(1);
  echo.delayTime.value = 0.36;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.32;
  echo.connect(feedback);
  feedback.connect(echo);
  tone.connect(master);
  tone.connect(echo);
  echo.connect(master);
  master.connect(ctx.destination);
  const noise = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate);
  noise.getChannelData(0).forEach((_, index, data) => {
    data[index] = Math.random() * 2 - 1;
  });

  let timer: ReturnType<typeof setInterval> | undefined;
  let nextTime = 0;
  let step = 0;

  const voice = (type: OscillatorType, freq: number, when: number, length: number, level: number, attack = 0.01) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, when);
    gain.gain.linearRampToValueAtTime(level, when + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + length);
    osc.connect(gain);
    gain.connect(tone);
    osc.start(when);
    osc.stop(when + length + 0.05);
  };

  const schedule = (piece: Piece, when: number, index: number) => {
    const stepLength = 60 / piece.bpm / 4;
    const [offset, quality] = piece.progression[Math.floor(index / 16) % piece.progression.length];
    const triad = (quality === "min" ? [0, 3, 7] : [0, 4, 7]).map((interval) => piece.root + offset + interval);
    const inBar = index % 16;
    if (inBar === 0) {
      triad.forEach((note) => voice("triangle", hz(note), when, stepLength * 16.5, 0.07, 0.6));
      voice("sine", hz(piece.root + offset - 12), when, stepLength * 8, piece.bass ? 0.16 : 0.1, 0.05);
    }
    if (piece.bass && inBar === 8) {
      voice("sine", hz(piece.root + offset - 12), when, stepLength * 6, 0.12, 0.03);
    }
    const arpNote = piece.arp[inBar];
    if (arpNote >= 0) {
      voice("triangle", hz(triad[arpNote % 3] + 12 * Math.floor(arpNote / 3 + 1)), when, stepLength * 3, 0.09, 0.005);
    }
    if (piece.drums) {
      if (inBar % 8 === 0) {
        voice("sine", 90, when, 0.16, 0.22, 0.002);
      }
      if (inBar % 2 === 0) {
        const hat = ctx.createBufferSource();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        filter.type = "highpass";
        filter.frequency.value = 7000;
        hat.buffer = noise;
        gain.gain.setValueAtTime(inBar % 4 === 0 ? 0.05 : 0.025, when);
        gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.05);
        hat.connect(filter);
        filter.connect(gain);
        gain.connect(tone);
        hat.start(when);
      }
    }
  };

  return {
    play(pieceIndex: number, volume: number) {
      const piece = PIECES[pieceIndex % PIECES.length];
      clearInterval(timer);
      void ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(volume, ctx.currentTime, 0.15);
      step = 0;
      nextTime = ctx.currentTime + 0.08;
      timer = setInterval(() => {
        while (nextTime < ctx.currentTime + 0.25) {
          schedule(piece, nextTime, step);
          nextTime += 60 / piece.bpm / 4;
          step += 1;
        }
      }, 40);
    },
    setVolume(volume: number) {
      master.gain.setTargetAtTime(volume, ctx.currentTime, 0.05);
    },
    stop() {
      clearInterval(timer);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
    },
    destroy() {
      clearInterval(timer);
      void ctx.close();
    },
  };
};

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/** A music player that plays: the record spins, the tonearm drops, the waveform fills as time passes, and you can scrub it. */
export default function MusicPlayerMockup({
  bare = false,
  index: indexProp,
  onIndexChange,
  onPlayingChange,
  onTime,
  playing: playingProp,
  tracks = TRACKS,
}: {
  bare?: boolean;
  /** Control which track is selected from outside. */
  index?: number;
  onIndexChange?: (index: number) => void;
  onPlayingChange?: (playing: boolean) => void;
  /** Called about twice a second with the playback position in seconds. */
  onTime?: (seconds: number) => void;
  /** Control whether it is playing from outside. */
  playing?: boolean;
  tracks?: Track[];
}) {
  const [innerIndex, setInnerIndex] = useState(0);
  const [innerPlaying, setInnerPlaying] = useState(false);
  const index = indexProp ?? innerIndex;
  const playing = playingProp ?? innerPlaying;
  const setIndex = (value: number) => {
    setInnerIndex(value);
    onIndexChange?.(value);
  };
  const setPlaying = (value: boolean | ((current: boolean) => boolean)) => {
    const next = typeof value === "function" ? value(playing) : value;
    setInnerPlaying(next);
    onPlayingChange?.(next);
  };
  // Time belongs to a track, so switching track starts it from zero without an effect.
  const [timeState, setTimeState] = useState({ i: 0, t: 0 });
  const time = timeState.i === index ? timeState.t : 0;
  const setTime = (update: number | ((current: number) => number)) =>
    setTimeState((previous) => {
      const base = previous.i === index ? previous.t : 0;
      return { i: index, t: typeof update === "function" ? update(base) : update };
    });
  const halfSeconds = Math.floor(time * 2);
  useEffect(() => {
    onTime?.(halfSeconds / 2);
    // only the half-second tick should report
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [halfSeconds, index]);
  const [volume, setVolume] = useState(0.7);
  const spin = useMotionValue(0);
  const speed = useRef(0);
  const engine = useRef<ReturnType<typeof createEngine> | null>(null);
  const file = useRef<HTMLAudioElement | null>(null);
  const track = tracks[index];

  // Start, pause or switch the sound. Tracks with a `src` use that file; the rest are generated.
  useEffect(() => {
    if (!playing) {
      engine.current?.stop();
      file.current?.pause();
      return;
    }
    if (track.src) {
      engine.current?.stop();
      if (!file.current || file.current.src !== new URL(track.src, window.location.href).href) {
        file.current = new Audio(track.src);
      }
      file.current.volume = volume;
      void file.current.play();
    } else {
      file.current?.pause();
      engine.current ??= createEngine();
      engine.current.play(index, volume);
    }
    // volume changes are handled below, so they do not restart the music
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, index]);
  useEffect(() => {
    engine.current?.setVolume(volume);
    if (file.current) {
      file.current.volume = volume;
    }
  }, [volume]);
  useEffect(
    () => () => {
      engine.current?.destroy();
      file.current?.pause();
    },
    []
  );

  useAnimationFrame((_, delta) => {
    // The record winds up and down instead of starting and stopping at full speed.
    speed.current += ((playing ? 1 : 0) - speed.current) * 0.04;
    spin.set(spin.get() + speed.current * 0.12 * delta);
    if (playing && track.src && file.current) {
      setTime(file.current.currentTime);
    } else if (playing) {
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
    <section className={bare ? "" : "[background-image:radial-gradient(ellipse_at_50%_40%,#c258273f,transparent_70%)] bg-neutral-950 px-4 py-16 text-white sm:py-24"}>
      {!bare && (
<div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-amber-300 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Press play</h2>
      </div>
      )}

      <div className="mx-auto w-full max-w-sm rounded-[32px] border border-white/10 bg-gradient-to-b from-neutral-800 to-neutral-900 p-6 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
        <div className="relative mx-auto size-64">
          <motion.div className="absolute inset-0 overflow-hidden rounded-full border-4 border-neutral-950 bg-neutral-950 shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652]" style={{ rotate: spin }}>
            <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 100 100">
              {[48, 44, 40, 36, 32, 28].map((radius) => (
                <circle cx="50" cy="50" fill="none" key={radius} r={radius} stroke="rgb(255 255 255 / 0.06)" strokeWidth="1.2" />
              ))}
              <path d="M50 2 A48 48 0 0 1 98 50" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="6" />
            </svg>
            <div className="absolute inset-[30%] overflow-hidden rounded-full border-2 border-neutral-950">
              {track.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="size-full object-cover" draggable={false} src={track.cover} />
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
          className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 mt-5 flex h-12 w-full cursor-pointer items-center gap-[3px]"
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const next = ((event.clientX - rect.left) / rect.width) * track.length;
            setTime(next);
            if (file.current && track.src) {
              file.current.currentTime = next;
            }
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
          <button aria-label="Previous track" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 cursor-pointer text-white/70 hover:text-white" onClick={() => choose(index - 1)} type="button">
            <svg className="size-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
          </button>
          <motion.button aria-label={playing ? "Pause" : "Play"} className="grid size-14 cursor-pointer place-items-center rounded-full bg-white text-neutral-900" onClick={() => setPlaying((value) => !value)} type="button" whileTap={{ scale: 0.92 }}>
            {playing ? (
              <svg className="size-6" fill="currentColor" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
            ) : (
              <svg className="size-6 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            )}
          </motion.button>
          <button aria-label="Next track" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 cursor-pointer text-white/70 hover:text-white" onClick={() => choose(index + 1)} type="button">
            <svg className="size-6" fill="currentColor" viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg>
          </button>
        </div>

        <label className="mt-4 flex items-center gap-3 text-xs text-white/50">
          Volume
          <input aria-label="Volume" className="h-1 flex-1 cursor-pointer accent-amber-300" max={1} min={0} onChange={(event) => setVolume(Number(event.target.value))} step={0.01} type="range" value={volume} />
        </label>
        <p className="mt-3 text-center text-[11px] text-white/35">Free to use. Music is generated live in your browser.</p>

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
