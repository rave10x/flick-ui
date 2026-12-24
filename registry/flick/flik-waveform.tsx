"use client";

import { MicIcon, PauseIcon, PlayIcon, Volume2Icon } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { MotionValue } from "motion/react";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type FlikWaveformVariant = "player" | "voice" | "compact";

export interface FlikWaveformProps {
  /** Number of vertical bars rendered along the track (default 44, or 28 in compact). */
  barCount?: number;
  /** Optional class names for the outer container. */
  className?: string;
  /** Duration in seconds when using synthetic playback without an audio src (default 38). */
  duration?: number;
  /** Controlled or initial playback state. */
  initialPlaying?: boolean;
  /** Show magnetic pointer-proximity wave ripple on hover (default true). */
  magneticHover?: boolean;
  /** Fired whenever playback starts or pauses. */
  onPlayingChange?: (playing: boolean) => void;
  /** Fired whenever scrubber progress (0–1) changes. */
  onProgressChange?: (progress: number) => void;
  /** Optional normalized peak heights (0.15–1). Generated deterministically when omitted. */
  peaks?: number[];
  /** Show playback speed button (1x / 1.5x / 2x) in player variant (default true). */
  showSpeedControl?: boolean;
  /** Optional audio file URL. When omitted, runs smooth deterministic playback. */
  src?: string;
  /** Optional subtitle or speaker metadata. */
  subtitle?: string;
  /** Optional title displayed above the waveform. */
  title?: string;
  /** Visual and interaction preset. */
  variant?: FlikWaveformVariant;
}

const SPEEDS = [1, 1.5, 2] as const;

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

const formatTime = (seconds: number) => {
  const whole = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

const generatePeaks = (count: number) =>
  Array.from({ length: count }, (_, i) => {
    const t = i / Math.max(1, count - 1);
    const waveA = Math.sin(t * Math.PI * 5.2) * 0.28;
    const waveB = Math.cos(t * Math.PI * 11.4 + 0.8) * 0.18;
    const envelope = 0.42 + Math.sin(t * Math.PI) * 0.26;
    return clamp(envelope + waveA + waveB, 0.18, 0.96);
  });

/* ---------- Individual reactive waveform bar ---------- */

const WaveBar = ({
  active,
  baseHeight,
  hoverNorm,
  index,
  isVoiceActive,
  magneticHover,
  reduceMotion,
  total,
}: {
  active: boolean;
  baseHeight: number;
  hoverNorm: MotionValue<number>;
  index: number;
  isVoiceActive: boolean;
  magneticHover: boolean;
  reduceMotion: boolean;
  total: number;
}) => {
  const position = total > 1 ? index / (total - 1) : 0.5;

  const hoverBoost = useTransform(hoverNorm, (h) => {
    if (!magneticHover || reduceMotion || h < 0) {
      return 1;
    }
    const dist = Math.abs(h - position);
    if (dist > 0.16) {
      return 1;
    }
    const bell = 0.5 * (1 + Math.cos((Math.PI * dist) / 0.16));
    return 1 + bell * 0.42;
  });

  const smoothScale = useSpring(
    hoverBoost,
    reduceMotion ? { duration: 0 } : { damping: 24, stiffness: 380 }
  );

  return (
    <motion.span
      aria-hidden="true"
      className={cn(
        "w-[2.5px] shrink-0 rounded-full transition-colors duration-150 sm:w-1",
        isVoiceActive
          ? "bg-blue-500"
          : active
            ? "bg-blue-600 dark:bg-blue-500"
            : "bg-foreground/15 dark:bg-white/15"
      )}
      style={{
        height: `${Math.round(baseHeight * 100)}%`,
        scaleY: smoothScale,
        transformOrigin: "center center",
      }}
    />
  );
};

/* ---------- Main FlikWaveform component ---------- */

/**
 * Tactile audio & AI voice waveform capsule with magnetic hover ripple,
 * scrubbable timestamp preview, speed control, and zero idle CPU usage.
 */
export const FlikWaveform = ({
  barCount,
  className,
  duration = 38,
  initialPlaying = false,
  magneticHover = true,
  onPlayingChange,
  onProgressChange,
  peaks,
  showSpeedControl = true,
  src,
  subtitle = "Voice synthesis",
  title = "Session recording",
  variant = "player",
}: FlikWaveformProps) => {
  const reduceMotion = useReducedMotion() ?? false;
  const resolvedCount =
    barCount ?? (variant === "compact" ? 28 : variant === "voice" ? 36 : 44);

  const staticPeaks = useMemo(() => {
    if (peaks && peaks.length > 0) {
      return Array.from({ length: resolvedCount }, (_, i) => {
        const srcIdx = Math.floor((i / resolvedCount) * peaks.length);
        return clamp(peaks[srcIdx] ?? 0.4, 0.16, 1);
      });
    }
    return generatePeaks(resolvedCount);
  }, [peaks, resolvedCount]);

  const [playing, setPlaying] = useState(initialPlaying);
  const [progress, setProgress] = useState(0.28);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [voicePeaks, setVoicePeaks] = useState<number[]>(staticPeaks);
  const [hoverTime, setHoverTime] = useState<number | null>(null);
  const [audioDuration, setAudioDuration] = useState(duration);

  const trackRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const draggingRef = useRef(false);

  const hoverNorm = useMotionValue(-1);
  const tipX = useMotionValue(0);
  const tipTransform = useMotionTemplate`translate3d(${tipX}px, 0, 0) translateX(-50%)`;

  const speed = SPEEDS[speedIndex];
  const effectiveDuration = src ? audioDuration : duration;
  const currentTime = progress * effectiveDuration;

  const setPlayback = useCallback(
    (next: boolean) => {
      setPlaying(next);
      onPlayingChange?.(next);
    },
    [onPlayingChange]
  );

  const updateProgress = useCallback(
    (nextRatio: number) => {
      const clamped = clamp(nextRatio, 0, 1);
      setProgress(clamped);
      onProgressChange?.(clamped);
      if (audioRef.current && Number.isFinite(audioRef.current.duration)) {
        audioRef.current.currentTime = clamped * audioRef.current.duration;
      }
    },
    [onProgressChange]
  );

  // Real <audio> binding when src is provided
  useEffect(() => {
    if (!src) {
      return;
    }
    const audio = new Audio(src);
    audioRef.current = audio;

    const onLoaded = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setAudioDuration(audio.duration);
      }
    };
    const onTime = () => {
      if (
        !draggingRef.current &&
        Number.isFinite(audio.duration) &&
        audio.duration > 0
      ) {
        setProgress(audio.currentTime / audio.duration);
      }
    };
    const onEnded = () => {
      setPlayback(false);
      setProgress(0);
    };

    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnded);
      audioRef.current = null;
    };
  }, [setPlayback, src]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    audio.playbackRate = speed;
    if (playing) {
      audio.play().catch(() => setPlayback(false));
    } else {
      audio.pause();
    }
  }, [playing, setPlayback, speed]);

  // Synthetic playback + voice oscillation loop (runs ONLY while playing!)
  useEffect(() => {
    if (!playing || src) {
      return;
    }
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;

      if (variant === "voice" && !reduceMotion) {
        setVoicePeaks(
          staticPeaks.map((base, i) => {
            const pulse =
              Math.sin(now * 0.008 + i * 0.55) * 0.22 +
              Math.cos(now * 0.013 - i * 0.35) * 0.14;
            return clamp(base * 0.72 + 0.18 + pulse, 0.16, 0.98);
          })
        );
      }

      if (variant !== "voice" && !draggingRef.current) {
        setProgress((prev) => {
          const next = prev + (dt * speed) / Math.max(1, duration);
          if (next >= 1) {
            onProgressChange?.(0);
            return 0;
          }
          onProgressChange?.(next);
          return next;
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    duration,
    onProgressChange,
    playing,
    reduceMotion,
    speed,
    src,
    staticPeaks,
    variant,
  ]);

  const scrubFromClientX = useCallback(
    (clientX: number, commitProgress: boolean) => {
      const track = trackRef.current;
      if (!track) {
        return;
      }
      const rect = track.getBoundingClientRect();
      if (rect.width <= 0) {
        return;
      }
      const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
      hoverNorm.set(ratio);
      tipX.set(ratio * rect.width);
      setHoverTime(ratio * effectiveDuration);
      if (commitProgress) {
        updateProgress(ratio);
      }
    },
    [effectiveDuration, hoverNorm, tipX, updateProgress]
  );

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button > 0 || variant === "voice") {
      return;
    }
    draggingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
    scrubFromClientX(e.clientX, true);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" && !draggingRef.current) {
      return;
    }
    scrubFromClientX(e.clientX, draggingRef.current);
  };

  const finishPointer = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) {
      draggingRef.current = false;
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }
    }
    if (e.pointerType !== "mouse") {
      hoverNorm.set(-1);
      setHoverTime(null);
    }
  };

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === " ") {
      e.preventDefault();
      setPlayback(!playing);
      return;
    }
    if (variant === "voice") {
      return;
    }
    const stepRatio = (e.shiftKey ? 5 : 2) / Math.max(1, effectiveDuration);
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      updateProgress(progress + stepRatio);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      updateProgress(progress - stepRatio);
    } else if (e.key === "Home") {
      e.preventDefault();
      updateProgress(0);
    } else if (e.key === "End") {
      e.preventDefault();
      updateProgress(1);
    }
  };

  const bars = variant === "voice" && playing ? voicePeaks : staticPeaks;

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "bg-card text-card-foreground inline-flex w-full max-w-sm items-center gap-3 rounded-full border px-2.5 py-2 shadow-xs",
          className
        )}
      >
        <button
          aria-label={playing ? "Pause audio" : "Play audio"}
          className="bg-primary text-primary-foreground grid size-8 shrink-0 cursor-pointer place-items-center rounded-full transition-transform active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          onClick={() => setPlayback(!playing)}
          type="button"
        >
          {playing ? (
            <PauseIcon className="size-3.5 fill-current" />
          ) : (
            <PlayIcon className="ml-0.5 size-3.5 fill-current" />
          )}
        </button>

        <div
          aria-label="Audio timeline"
          aria-valuemax={Math.round(effectiveDuration)}
          aria-valuemin={0}
          aria-valuenow={Math.round(currentTime)}
          aria-valuetext={`${formatTime(currentTime)} of ${formatTime(effectiveDuration)}`}
          className="relative flex h-7 min-w-0 flex-1 cursor-pointer touch-none items-center justify-between gap-[1.5px] outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md sm:gap-[2px]"
          onKeyDown={handleKeyDown}
          onPointerCancel={finishPointer}
          onPointerDown={handlePointerDown}
          onPointerLeave={() => {
            hoverNorm.set(-1);
            setHoverTime(null);
          }}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointer}
          ref={trackRef}
          role="slider"
          tabIndex={0}
        >
          {bars.map((height, i) => (
            <WaveBar
              active={i / Math.max(1, bars.length - 1) <= progress}
              baseHeight={height}
              hoverNorm={hoverNorm}
              index={i}
              isVoiceActive={false}
              key={i}
              magneticHover={magneticHover}
              reduceMotion={reduceMotion}
              total={bars.length}
            />
          ))}
        </div>

        <span className="text-muted-foreground pr-1.5 font-mono text-[11px] tabular-nums">
          {formatTime(currentTime)}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "bg-card text-card-foreground flex w-full max-w-md flex-col gap-4 rounded-3xl border p-5 shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]",
        className
      )}
    >
      {/* Header row */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <button
            aria-label={
              variant === "voice"
                ? playing
                  ? "Stop voice stream"
                  : "Start voice stream"
                : playing
                  ? "Pause audio"
                  : "Play audio"
            }
            className={cn(
              "grid size-10 shrink-0 cursor-pointer place-items-center rounded-xl border transition-all active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
              playing
                ? "border-blue-600 bg-blue-600 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_3px_rgb(0_0_0/0.06),0_2px_3px_rgb(15_23_42/0.09)]"
                : "bg-muted/70 hover:bg-accent text-foreground"
            )}
            onClick={() => setPlayback(!playing)}
            type="button"
          >
            {variant === "voice" ? (
              <MicIcon className="size-4" />
            ) : playing ? (
              <PauseIcon className="size-4 fill-current" />
            ) : (
              <PlayIcon className="ml-0.5 size-4 fill-current" />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="truncate text-[15px] font-semibold tracking-tight">
                {title}
              </p>
              {variant === "voice" && (
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium uppercase",
                    playing
                      ? "border-blue-500/35 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      playing ? "animate-pulse bg-blue-500" : "bg-muted-foreground/50"
                    )}
                  />
                  {playing ? "Live" : "Idle"}
                </span>
              )}
            </div>
            <p className="text-muted-foreground truncate text-xs">{subtitle}</p>
          </div>
        </div>

        {variant === "player" && showSpeedControl ? (
          <button
            aria-label={`Playback speed ${speed}x`}
            className="bg-muted/60 hover:bg-accent text-foreground shrink-0 cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-xs font-medium tabular-nums transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            onClick={() => setSpeedIndex((i) => (i + 1) % SPEEDS.length)}
            type="button"
          >
            {speed}×
          </button>
        ) : (
          <span className="text-muted-foreground grid size-8 place-items-center rounded-lg border">
            <Volume2Icon className="size-3.5" />
          </span>
        )}
      </div>

      {/* Scrubbable magnetic waveform */}
      <div className="relative pt-2">
        <AnimatePresence>
          {variant !== "voice" && hoverTime !== null && (
            <motion.span
              animate={{ opacity: 1, y: 0 }}
              className="bg-foreground text-background pointer-events-none absolute -top-5 left-0 z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums shadow-sm"
              exit={{ opacity: 0, y: 3 }}
              initial={{ opacity: 0, y: 3 }}
              style={{ transform: tipTransform }}
              transition={{ duration: 0.12 }}
            >
              {formatTime(hoverTime)}
            </motion.span>
          )}
        </AnimatePresence>

        <div
          aria-label={
            variant === "voice"
              ? "Live voice waveform"
              : "Audio timeline. Use Left and Right arrow keys to scrub, Space to play or pause."
          }
          aria-valuemax={variant === "voice" ? undefined : Math.round(effectiveDuration)}
          aria-valuemin={variant === "voice" ? undefined : 0}
          aria-valuenow={variant === "voice" ? undefined : Math.round(currentTime)}
          aria-valuetext={
            variant === "voice"
              ? playing
                ? "Active"
                : "Paused"
              : `${formatTime(currentTime)} of ${formatTime(effectiveDuration)}`
          }
          className={cn(
            "relative flex h-14 w-full touch-none items-center justify-between gap-[2px] rounded-xl px-1 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:gap-[3px]",
            variant === "voice" ? "cursor-default" : "cursor-pointer"
          )}
          onKeyDown={handleKeyDown}
          onPointerCancel={finishPointer}
          onPointerDown={handlePointerDown}
          onPointerLeave={() => {
            hoverNorm.set(-1);
            setHoverTime(null);
          }}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointer}
          ref={trackRef}
          role={variant === "voice" ? "status" : "slider"}
          tabIndex={0}
        >
          {bars.map((height, i) => (
            <WaveBar
              active={
                variant === "voice"
                  ? playing
                  : i / Math.max(1, bars.length - 1) <= progress
              }
              baseHeight={height}
              hoverNorm={hoverNorm}
              index={i}
              isVoiceActive={variant === "voice" && playing}
              key={i}
              magneticHover={magneticHover}
              reduceMotion={reduceMotion}
              total={bars.length}
            />
          ))}
        </div>
      </div>

      {/* Footer timestamps */}
      <div className="text-muted-foreground flex items-center justify-between font-mono text-[11px] tabular-nums">
        <span>
          {variant === "voice"
            ? playing
              ? "48 kHz · Stream active"
              : "Tap mic to simulate live voice"
            : formatTime(currentTime)}
        </span>
        <span>
          {variant === "voice"
            ? `${resolvedCount} bands`
            : formatTime(effectiveDuration)}
        </span>
      </div>
    </div>
  );
};
