"use client";

import { CheckIcon, MoveRightIcon } from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useState } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface TearTicketProps {
  children: ReactNode;
  className?: string;
  onTear?: () => void;
  /** Reset after this many milliseconds. Use 0 to stay torn. */
  resetAfter?: number;
  /** What the stub shows. */
  stub: ReactNode;
}

const NOTCH = "10px";
const MAIN_MASK = `radial-gradient(${NOTCH} at 100% 0, #0000 98%, #000) top / 100% 51% no-repeat, radial-gradient(${NOTCH} at 100% 100%, #0000 98%, #000) bottom / 100% 51% no-repeat`;
const STUB_MASK = `radial-gradient(${NOTCH} at 0 0, #0000 98%, #000) top / 100% 51% no-repeat, radial-gradient(${NOTCH} at 0 100%, #0000 98%, #000) bottom / 100% 51% no-repeat`;
const TEAR_DISTANCE = 70;

/** A ticket with a perforated stub. Pull or activate the stub to tear it off. */
export const TearTicket = ({
  children,
  className,
  onTear,
  resetAfter = 2400,
  stub,
}: TearTicketProps) => {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useTransform(x, [0, 120], [0, 10]);
  const rotate = useTransform(x, [0, 140], [0, 9]);
  const hintOpacity = useTransform(x, [0, 24], [0.7, 0]);
  const seamGlow = useTransform(x, [0, TEAR_DISTANCE], [0, 1]);
  const [torn, setTorn] = useState(false);

  const tear = async () => {
    if (torn) {
      return;
    }
    setTorn(true);
    onTear?.();
    await animate(x, 320, {
      duration: reduceMotion ? 0.05 : 0.35,
      ease: [0.32, 0.72, 0, 1],
    });
    if (resetAfter > 0) {
      setTimeout(() => {
        x.set(0);
        setTorn(false);
      }, resetAfter);
    }
  };

  return (
    <div className={cn("drop-shadow-[0_9px_10px_rgb(15_23_42/0.16)]", className)}>
      <div className="relative flex h-36 w-full max-w-md">
        <div
          className="bg-card text-card-foreground relative flex flex-1 flex-col justify-center rounded-l-2xl px-6"
          style={{ mask: MAIN_MASK, WebkitMask: MAIN_MASK }}
        >
          <span aria-hidden className="pointer-events-none absolute top-3 left-5 h-2 w-16 opacity-40 [background:repeating-linear-gradient(90deg,currentColor_0_1px,transparent_1px_3px,currentColor_3px_6px,transparent_6px_8px)]" />
          {children}

          {/* Torn / Verified stamp on the main ticket edge */}
          <AnimatePresence>
            {torn && (
              <motion.span
                animate={{ opacity: 1, scale: 1 }}
                className="absolute right-5 bottom-3 inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-emerald-600 uppercase dark:text-emerald-400"
                exit={{ opacity: 0, scale: 0.9 }}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.75 }}
                transition={{ damping: 20, stiffness: 360, type: "spring" }}
              >
                <CheckIcon className="size-3 stroke-[2.5]" />
                Redeemed
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Tension glow along the perforation seam while pulling */}
        {!torn && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-3 right-28 z-10 w-px bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]"
            style={{ opacity: seamGlow }}
          />
        )}

        <motion.div
          animate={{ opacity: torn ? 0 : 1 }}
          aria-label="Pull stub to tear ticket"
          className="relative w-28 shrink-0 cursor-grab touch-none outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:cursor-grabbing"
          drag={torn ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={{ left: 0, right: 0.7 }}
          onDragEnd={(_, info) => {
            if (x.get() > TEAR_DISTANCE || info.velocity.x > 500) {
              tear();
            } else {
              animate(x, 0, { damping: 20, stiffness: 300, type: "spring" });
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              tear();
            }
          }}
          role="button"
          style={{ rotate, x, y }}
          tabIndex={torn ? -1 : 0}
          transition={{ duration: 0.25 }}
        >
          <div
            className="relative flex size-full flex-col items-center justify-center rounded-r-2xl bg-gradient-to-br from-blue-600 to-blue-800 px-4 text-center text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
            style={{ mask: STUB_MASK, WebkitMask: STUB_MASK }}
          >
            {stub}
            <motion.span
              aria-hidden="true"
              className="mt-1.5 inline-flex items-center gap-1 font-mono text-[9px] tracking-wider text-white/80 uppercase"
              style={{ opacity: hintOpacity }}
            >
              Pull
              <MoveRightIcon className="size-2.5" />
            </motion.span>
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-3 left-0 border-l-2 border-dashed border-white/45"
          />
        </motion.div>
      </div>
    </div>
  );
};
