"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

interface Ripple {
  id: number;
  size: number;
  x: number;
  y: number;
}

export const RippleButton = ({
  className,
  children,
  onClick,
  ...props
}: React.ComponentProps<"button">) => {
  const [ripples, setRipples] = React.useState<Ripple[]>([]);
  const nextId = React.useRef(0);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const id = nextId.current++;
    setRipples((current) => [
      ...current,
      {
        id,
        size,
        x: event.clientX - rect.left - size / 2,
        y: event.clientY - rect.top - size / 2,
      },
    ]);
    onClick?.(event);
  };

  const removeRipple = (id: number) =>
    setRipples((current) => current.filter((ripple) => ripple.id !== id));

  return (
    <button
      className={cn(
        "bg-primary text-primary-foreground relative inline-flex h-11 items-center justify-center overflow-hidden rounded-xl px-6 text-sm font-medium outline-none transition-transform active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className
      )}
      onClick={handleClick}
      type="button"
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            animate={{ opacity: 0, scale: 1 }}
            aria-hidden="true"
            className="bg-primary-foreground/30 pointer-events-none absolute rounded-full"
            initial={{ opacity: 0.6, scale: 0 }}
            key={ripple.id}
            onAnimationComplete={() => removeRipple(ripple.id)}
            style={{
              height: ripple.size,
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
            }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>
    </button>
  );
};
