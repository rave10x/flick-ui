"use client";

import { animate, motion, useMotionValue } from "motion/react";
import { useState } from "react";
import type { ComponentProps, PointerEvent as ReactPointerEvent } from "react";

import { cn } from "@/lib/utils";

type Side = "top" | "right" | "bottom" | "left";

const OFFSETS: Record<Side, { x: string; y: string }> = {
  bottom: { x: "0%", y: "101%" },
  left: { x: "-101%", y: "0%" },
  right: { x: "101%", y: "0%" },
  top: { x: "0%", y: "-101%" },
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

/** The fill slides in from the side the pointer entered, and out the side it leaves. */
export const DirectionalButton = ({
  activeTextClassName = "text-white",
  children,
  className,
  fillClassName = "bg-blue-600",
  ...props
}: DirectionalButtonProps) => {
  const x = useMotionValue("-101%");
  const y = useMotionValue("0%");
  const [active, setActive] = useState(false);
  const transition = { duration: 0.32, ease: [0.23, 1, 0.32, 1] } as const;

  const enter = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const offset = OFFSETS[nearestSide(event)];
    x.jump(offset.x);
    y.jump(offset.y);
    animate(x, "0%", transition);
    animate(y, "0%", transition);
    setActive(true);
  };

  const leave = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const offset = OFFSETS[nearestSide(event)];
    animate(x, offset.x, transition);
    animate(y, offset.y, transition);
    setActive(false);
  };

  return (
    <button
      className={cn(
        "bg-card relative inline-flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-xl border px-7 text-sm font-semibold outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98]",
        active ? activeTextClassName : "text-foreground",
        className
      )}
      onPointerEnter={enter}
      onPointerLeave={leave}
      type="button"
      {...props}
    >
      <motion.span
        aria-hidden="true"
        className={cn("absolute inset-0", fillClassName)}
        style={{ x, y }}
      />
      <span className="relative">{children}</span>
    </button>
  );
};
