"use client";

import { motion } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

export interface AnimatedSwitchProps {
  checked?: boolean;
  className?: string;
  defaultChecked?: boolean;
  label?: string;
  onCheckedChange?: (checked: boolean) => void;
}

const SPRING = { damping: 28, stiffness: 520, type: "spring" } as const;

export const AnimatedSwitch = ({
  checked,
  className,
  defaultChecked = false,
  label = "Toggle",
  onCheckedChange,
}: AnimatedSwitchProps) => {
  const [internal, setInternal] = React.useState(defaultChecked);
  const isOn = checked ?? internal;

  const toggle = () => {
    const next = !isOn;
    setInternal(next);
    onCheckedChange?.(next);
  };

  return (
    <button
      aria-checked={isOn}
      aria-label={label}
      className={cn(
        "relative flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full p-1 outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        isOn ? "bg-primary justify-end" : "bg-muted justify-start",
        className
      )}
      onClick={toggle}
      role="switch"
      type="button"
    >
      <motion.span
        className="bg-background block h-6 rounded-full shadow-md"
        layout
        transition={SPRING}
        whileTap={{ width: 32 }}
        style={{ width: 24 }}
      />
    </button>
  );
};
