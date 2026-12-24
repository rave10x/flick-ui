"use client";

import {
  CheckIcon,
  ChevronDownIcon,
  RotateCcwIcon,
  XIcon,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export type FluidNotchVariant = "default" | "compact" | "floating";

export interface FluidNotchQuestion {
  /** Optional short label above the question (e.g. "Step 01" or "Design"). */
  category?: string;
  /** Unique question identifier. */
  id: string;
  /** Answer choices rendered inside the expanded grainy card. */
  options: string[];
  /** Question text shown when the notch melts open. */
  prompt: string;
}

export interface FluidNotchProps {
  /** Accent hex color for the live dot, selection flash, and progress bar. */
  accent?: string;
  /** Optional class name for the outer wrapper. */
  className?: string;
  /** Start expanded on mount (default false). */
  defaultOpen?: boolean;
  /** Fold the grainy card back into the dark notch after answering each question (default true). */
  foldOnAnswer?: boolean;
  /** Fired whenever a question is answered, passing the remaining unreviewed count. */
  onAnswer?: (
    question: FluidNotchQuestion,
    answer: string,
    remaining: number
  ) => void;
  /** Fired once all questions have been answered. */
  onComplete?: (answers: Record<string, string>) => void;
  /** Fired when the user resets the review queue. */
  onReset?: () => void;
  /** Queue of single-focus questions reviewed one at a time. */
  questions: FluidNotchQuestion[];
  /** Label displayed on the collapsed dark notch (default "Review"). */
  title?: string;
  /** Visual footprint preset. */
  variant?: FluidNotchVariant;
}

const MORPH_SPRING = {
  damping: 26,
  mass: 0.8,
  stiffness: 290,
  type: "spring",
} as const;

const FOLD_EASE = [0.22, 1, 0.36, 1] as const;

const GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")";

/**
 * A dark notch that melts into a grainy card showing one question at a time.
 * Answering a question confirms briefly, folds the card back into the notch,
 * and decrements the remaining review count.
 */
export const FluidNotch = ({
  accent = "#3b82f6",
  className,
  defaultOpen = false,
  foldOnAnswer = true,
  onAnswer,
  onComplete,
  onReset,
  questions,
  title = "Review",
  variant = "default",
}: FluidNotchProps) => {
  const reduceMotion = useReducedMotion() ?? false;
  const headingId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [open, setOpen] = useState(defaultOpen);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [picked, setPicked] = useState<string | null>(null);
  const [folding, setFolding] = useState(false);

  const total = questions.length;
  const answeredCount = Math.min(index, total);
  const remaining = Math.max(0, total - answeredCount);
  const isDone = total > 0 && remaining === 0;
  const current = !isDone ? questions[index] : undefined;

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const handleSelect = useCallback(
    (option: string) => {
      if (!current || picked || folding) {
        return;
      }

      setPicked(option);
      const nextAnswers = { ...answers, [current.id]: option };
      const nextIndex = index + 1;
      const nextRemaining = Math.max(0, total - nextIndex);

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      if (foldOnAnswer) {
        timerRef.current = setTimeout(
          () => {
            setFolding(true);
            setOpen(false);

            timerRef.current = setTimeout(
              () => {
                setAnswers(nextAnswers);
                setIndex(nextIndex);
                setPicked(null);
                setFolding(false);
                onAnswer?.(current, option, nextRemaining);
                if (nextRemaining === 0) {
                  onComplete?.(nextAnswers);
                }
              },
              reduceMotion ? 60 : 220
            );
          },
          reduceMotion ? 80 : 240
        );
      } else {
        timerRef.current = setTimeout(
          () => {
            setAnswers(nextAnswers);
            setIndex(nextIndex);
            setPicked(null);
            onAnswer?.(current, option, nextRemaining);
            if (nextRemaining === 0) {
              setOpen(false);
              onComplete?.(nextAnswers);
            }
          },
          reduceMotion ? 80 : 220
        );
      }
    },
    [
      answers,
      current,
      foldOnAnswer,
      folding,
      index,
      onAnswer,
      onComplete,
      picked,
      reduceMotion,
      total,
    ]
  );

  const handleReset = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setOpen(false);
    setIndex(0);
    setAnswers({});
    setPicked(null);
    setFolding(false);
    onReset?.();
  }, [onReset]);

  const isCompact = variant === "compact";
  const maxCardWidth = isCompact ? "max-w-[19.5rem]" : "max-w-[23.5rem]";

  return (
    <div
      className={cn(
        "flex w-full flex-col items-center [perspective:1100px]",
        variant === "floating" && "py-2",
        className
      )}
      ref={rootRef}
    >
      <motion.div
        animate={
          reduceMotion
            ? { opacity: 1 }
            : {
                rotateX: open ? 0 : folding ? -10 : 0,
                scale: folding ? 0.96 : 1,
              }
        }
        className={cn(
          "relative w-full overflow-hidden border border-white/12 bg-[#0c0e13] bg-gradient-to-b from-white/[0.075] to-transparent text-white shadow-[inset_0_1px_1px_#ffffff26,0_24px_60px_-16px_rgb(0_0_0/0.65)] ring-1 ring-inset ring-white/10",
          open
            ? cn(maxCardWidth, "rounded-3xl")
            : isCompact
              ? "w-fit max-w-full rounded-full"
              : "w-fit max-w-full rounded-full"
        )}
        layout={!reduceMotion}
        style={{ transformOrigin: "top center" }}
        transition={reduceMotion ? { duration: 0.14 } : MORPH_SPRING}
      >
        {/* Subtle organic film grain texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.075] mix-blend-overlay"
          style={{ backgroundImage: GRAIN_SVG }}
        />

        {/* Soft top ambient rim light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.06] to-transparent"
        />

        <AnimatePresence initial={false} mode="popLayout">
          {!open ? (
            /* ---------- Collapsed Dark Notch ---------- */
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "relative flex items-center gap-2.5",
                isCompact ? "px-3 py-1.5" : "px-4 py-2"
              )}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
              key="notch"
              transition={{ duration: 0.18, ease: FOLD_EASE }}
            >
              {isDone ? (
                <>
                  <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <CheckIcon className="size-3" />
                  </span>
                  <span className="text-xs font-medium tracking-tight text-white/90">
                    All reviewed
                  </span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-white/65 tabular-nums">
                    {total}/{total}
                  </span>
                  <button
                    aria-label="Reset review queue"
                    className="ml-0.5 inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[10px] font-medium text-white transition-colors hover:bg-white/15 outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    onClick={handleReset}
                    type="button"
                  >
                    <RotateCcwIcon className="size-2.5" />
                    Reset
                  </button>
                </>
              ) : (
                <button
                  aria-expanded={false}
                  aria-label={`${title}: ${remaining} remaining to review. Activate to open question.`}
                  className="group flex cursor-pointer items-center gap-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-full"
                  onClick={() => setOpen(true)}
                  type="button"
                >
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-full"
                    style={{
                      backgroundColor: accent,
                      boxShadow: `0 0 10px ${accent}`,
                    }}
                  />
                  <span className="text-xs font-medium tracking-tight text-white/95">
                    {title}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.08] px-2 py-0.5 font-mono text-[10px] font-medium text-white/80 tabular-nums">
                    {remaining} left
                  </span>
                  <ChevronDownIcon className="size-3.5 text-white/55 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-white" />
                </button>
              )}
            </motion.div>
          ) : (
            /* ---------- Expanded Grainy Card (One Question at a Time) ---------- */
            <motion.div
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              aria-labelledby={headingId}
              className={cn("relative flex flex-col", isCompact ? "p-4" : "p-5")}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotateX: -12, y: -6 }
              }
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotateX: 10, y: 6 }
              }
              key={`card-${current?.id ?? "done"}`}
              role="region"
              transition={{ duration: reduceMotion ? 0.14 : 0.24, ease: FOLD_EASE }}
            >
              {/* Header & Queue Counter */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full"
                    style={{ backgroundColor: accent }}
                  />
                  <span className="font-mono text-[10px] font-medium tracking-wider text-white/60 uppercase">
                    {current?.category ?? title}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-white/75 tabular-nums">
                    {remaining} to review
                  </span>
                </div>

                <button
                  aria-label="Fold card back into notch"
                  className="grid size-7 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/[0.05] text-white/60 transition-colors hover:bg-white/10 hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  onClick={() => setOpen(false)}
                  type="button"
                >
                  <XIcon className="size-3.5" />
                </button>
              </div>

              {/* Segmented step bar */}
              <div
                aria-hidden="true"
                className="mt-3 flex gap-1"
              >
                {questions.map((q, i) => (
                  <span
                    className="h-0.5 flex-1 rounded-full transition-colors duration-300"
                    key={q.id}
                    style={{
                      backgroundColor:
                        i < index
                          ? accent
                          : i === index
                            ? "rgba(255,255,255,0.65)"
                            : "rgba(255,255,255,0.14)",
                    }}
                  />
                ))}
              </div>

              {/* Question Prompt */}
              {current && (
                <div className="mt-4">
                  <h3
                    className={cn(
                      "font-semibold tracking-tight text-white text-balance",
                      isCompact ? "text-sm leading-snug" : "text-base leading-snug"
                    )}
                    id={headingId}
                  >
                    {current.prompt}
                  </h3>

                  {/* Answer Chips */}
                  <div className="mt-4 flex flex-col gap-2">
                    {current.options.map((option) => {
                      const selected = picked === option;
                      return (
                        <motion.button
                          className={cn(
                            "flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                            selected
                              ? "border-white/35 bg-white/15 text-white"
                              : "border-white/10 bg-white/[0.04] text-white/85 hover:border-white/25 hover:bg-white/[0.09]"
                          )}
                          disabled={Boolean(picked)}
                          key={option}
                          onClick={() => handleSelect(option)}
                          type="button"
                          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                        >
                          <span>{option}</span>
                          <span
                            className={cn(
                              "grid size-4 shrink-0 place-items-center rounded-full border transition-colors",
                              selected
                                ? "border-transparent text-white"
                                : "border-white/20"
                            )}
                            style={
                              selected ? { backgroundColor: accent } : undefined
                            }
                          >
                            {selected && <CheckIcon className="size-2.5" />}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
