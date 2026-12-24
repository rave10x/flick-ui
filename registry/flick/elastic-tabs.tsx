"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

export interface ElasticTab {
  label: string;
  value: string;
}

export interface ElasticTabsProps {
  className?: string;
  defaultValue?: string;
  indicatorClassName?: string;
  onValueChange?: (value: string) => void;
  tabs: ElasticTab[];
}

const FAST = { damping: 26, stiffness: 520, type: "spring" } as const;
const SLOW = { damping: 24, stiffness: 150, type: "spring" } as const;

/** Tabs with an underline that stretches: the leading edge leaps, the trailing edge follows. */
export const ElasticTabs = ({
  className,
  defaultValue,
  indicatorClassName = "bg-blue-600",
  onValueChange,
  tabs,
}: ElasticTabsProps) => {
  const [value, setValue] = useState(defaultValue ?? tabs[0]?.value);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const left = useMotionValue(0);
  const right = useMotionValue(0);
  const width = useTransform([left, right], ([l, r]: number[]) => Math.max(0, r - l));
  const ready = useRef(false);

  const place = useCallback(
    (next: string, instant: boolean) => {
      const node = refs.current[next];
      if (!node) {
        return;
      }
      const l = node.offsetLeft;
      const r = l + node.offsetWidth;
      if (instant) {
        left.set(l);
        right.set(r);
        return;
      }
      const movingRight = l > left.get();
      animate(left, l, movingRight ? SLOW : FAST);
      animate(right, r, movingRight ? FAST : SLOW);
    },
    [left, right]
  );

  useEffect(() => {
    place(value, !ready.current);
    ready.current = true;
  }, [place, value]);

  return (
    <div
      aria-label="Tabs"
      className={cn("relative flex w-fit gap-1 border-b", className)}
      role="tablist"
    >
      {tabs.map((tab) => (
        <button
          aria-selected={value === tab.value}
          className={cn(
            "relative cursor-pointer px-4 py-3 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500",
            value === tab.value
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
          key={tab.value}
          onClick={() => {
            setValue(tab.value);
            onValueChange?.(tab.value);
          }}
          ref={(node) => {
            refs.current[tab.value] = node;
          }}
          role="tab"
          type="button"
        >
          {tab.label}
        </button>
      ))}
      <motion.span
        aria-hidden="true"
        className={cn("absolute -bottom-px h-0.5 rounded-full", indicatorClassName)}
        style={{ left, width }}
      />
    </div>
  );
};
