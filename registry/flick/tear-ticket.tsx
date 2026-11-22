"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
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

/** A ticket with a perforated stub. Pull the stub to tear it off. */
export const TearTicket = ({
  children,
  className,
  onTear,
  resetAfter = 2400,
  stub,
}: TearTicketProps) => {
  const x = useMotionValue(0);
  const y = useTransform(x, [0, 120], [0, 10]);
  const rotate = useTransform(x, [0, 140], [0, 9]);
  const [torn, setTorn] = useState(false);

  const tear = async () => {
    setTorn(true);
    onTear?.();
    await animate(x, 320, { duration: 0.35, ease: [0.32, 0.72, 0, 1] });
    if (resetAfter > 0) {
      setTimeout(() => {
        x.set(0);
        setTorn(false);
      }, resetAfter);
    }
  };

  return (
    <div className={cn("drop-shadow-md", className)}>
      <div className="flex h-36 w-full max-w-md">
        <div
          className="bg-secondary text-secondary-foreground flex flex-1 flex-col justify-center rounded-l-2xl px-6"
          style={{ mask: MAIN_MASK, WebkitMask: MAIN_MASK }}
        >
          {children}
        </div>
        <motion.div
          animate={{ opacity: torn ? 0 : 1 }}
          className="relative w-28 shrink-0 cursor-grab touch-none active:cursor-grabbing"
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
          style={{ rotate, x, y }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="flex size-full items-center justify-center rounded-r-2xl bg-blue-600 px-4 text-center text-white"
            style={{ mask: STUB_MASK, WebkitMask: STUB_MASK }}
          >
            {stub}
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-3 left-0 border-l-2 border-dashed border-white/40"
          />
        </motion.div>
      </div>
    </div>
  );
};
