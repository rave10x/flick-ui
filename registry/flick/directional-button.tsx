"use client";

import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { useRef, useState } from "react";
import type { ComponentProps, PointerEvent as ReactPointerEvent } from "react";

import { cn } from "@/lib/utils";

type Side = "top" | "right" | "bottom" | "left";

const OFFSETS: Record<Side, { nx: number; ny: number; x: string; y: string }> = {
  bottom: { nx: 0, ny: -1.5, x: "0%", y: "101%" },
  left: { nx: 2, ny: 0, x: "-101%", y: "0%" },
  right: { nx: -2, ny: 0, x: "101%", y: "0%" },
  top: { nx: 0, ny: 1.5, x: "0%", y: "-101%" },
};

const nearestSide = (event: ReactPointerEvent<HTMLElement>): Side => {
  const rect = event.currentTarget.getBoundingClientRect();
  const dx = (event.clientX - rect.left) / rect.width - 0.5;
  const dy = (event.clientY - rect.top) / rect.height - 0.5;
  if (Math.abs(dx) * rect.width > Math.abs(dy) * rect.height) {
    return dx < 0 ? "left" : "right";
  }
  return dy < 0 ? "top" : "bottom";
};

export interface DirectionalButtonProps extends ComponentProps<"button"> {
  activeTextClassName?: string;
  fillClassName?: string;
}

/** The fill slides in from the side the pointer entered, tracks pointer sheen, and exits where it leaves. */
export const DirectionalButton = ({
  activeTextClassName = "text-white",
  children,
  className,
  fillClassName = "bg-blue-600",
  ...props
}: DirectionalButtonProps) => {
  const reduceMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const x = useMotionValue("-101%");
  const y = useMotionValue("0%");
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const labelX = useMotionValue(0);
  const labelY = useMotionValue(0);

  const [active, setActive] = useState(false);
  const transition = {
    duration: reduceMotion ? 0.05 : 0.32,
    ease: [0.23, 1, 0.32, 1],
  } as const;

  const sheen = useMotionTemplate`radial-gradient(120px circle at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.28), transparent 70%)`;

  const updatePointer = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) {
      return;
    }
    sheenX.set(((event.clientX - rect.left) / rect.width) * 100);
    sheenY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  const enter = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const side = nearestSide(event);
    const offset = OFFSETS[side];
    updatePointer(event);
    x.jump(offset.x);
    y.jump(offset.y);
    animate(x, "0%", transition);
    animate(y, "0%", transition);
    if (!reduceMotion) {
      animate(labelX, offset.nx, { damping: 20, stiffness: 360, type: "spring" });
      animate(labelY, offset.ny, { damping: 20, stiffness: 360, type: "spring" });
    }
    setActive(true);
  };

  const leave = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const offset = OFFSETS[nearestSide(event)];
    animate(x, offset.x, transition);
    animate(y, offset.y, transition);
    animate(labelX, 0, { damping: 24, stiffness: 320, type: "spring" });
    animate(labelY, 0, { damping: 24, stiffness: 320, type: "spring" });
    setActive(false);
  };

  return (
    <button
      className={cn(
        "bg-card relative inline-flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-xl border shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_3px_rgb(0_0_0/0.06),0_2px_3px_rgb(15_23_42/0.09)] px-7 text-sm font-semibold transition-[color,transform] duration-150 ease-out motion-reduce:transition-none outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.97]",
        active ? activeTextClassName : "text-foreground",
        className
      )}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onPointerMove={updatePointer}
      ref={buttonRef}
      type="button"
      {...props}
    >
      <motion.span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]",
          fillClassName
        )}
        style={{ x, y }}
      >
        <motion.span
          className="pointer-events-none absolute inset-0 motion-reduce:hidden"
          style={{ background: sheen }}
        />
      </motion.span>
      <motion.span
        className="relative inline-flex items-center justify-center"
        style={{ x: labelX, y: labelY }}
      >
        {children}
      </motion.span>
    </button>
  );
};
