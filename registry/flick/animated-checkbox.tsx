"use client";

import { motion } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

export interface AnimatedCheckboxProps {
  checked?: boolean;
  className?: string;
  defaultChecked?: boolean;
  label: string;
  onCheckedChange?: (checked: boolean) => void;
}

export const AnimatedCheckbox = ({
  checked,
  className,
  defaultChecked = false,
  label,
  onCheckedChange,
}: AnimatedCheckboxProps) => {
  const [internal, setInternal] = React.useState(defaultChecked);
  const isChecked = checked ?? internal;

  const toggle = () => {
    const next = !isChecked;
    setInternal(next);
    onCheckedChange?.(next);
  };

  return (
    <button
      aria-checked={isChecked}
      className={cn(
        "group flex cursor-pointer items-center gap-3 text-sm outline-none",
        className
      )}
      onClick={toggle}
      role="checkbox"
      type="button"
    >
      <motion.span
        animate={{ scale: isChecked ? [1, 0.88, 1] : 1 }}
        className={cn(
          "flex size-6 items-center justify-center rounded-md border-2 transition-colors duration-200 group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2",
          isChecked ? "bg-primary border-primary" : "border-input bg-background"
        )}
        transition={{ duration: 0.25 }}
      >
        <svg
          className="stroke-primary-foreground size-4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
          viewBox="0 0 24 24"
        >
          <motion.path
            animate={{ opacity: isChecked ? 1 : 0, pathLength: isChecked ? 1 : 0 }}
            d="M5 12.5 10 17.5 19 7"
            initial={false}
            transition={{ duration: 0.25, ease: "easeOut" }}
          />
        </svg>
      </motion.span>
      <span className={cn("transition-opacity", isChecked && "opacity-60")}>
        {label}
      </span>
    </button>
  );
};
