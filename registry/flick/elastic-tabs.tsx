"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";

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
const PILL_SPRING = { damping: 30, stiffness: 420, type: "spring" } as const;

/** Tabs with an elastic underline that stretches between selections and a hover ghost pill. */
export const ElasticTabs = ({
  className,
  defaultValue,
  indicatorClassName = "bg-blue-600",
  onValueChange,
  tabs,
}: ElasticTabsProps) => {
  const id = useId();
  const [value, setValue] = useState(defaultValue ?? tabs[0]?.value);
  const [hovered, setHovered] = useState<string | null>(null);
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

  const select = (next: string) => {
    setValue(next);
    onValueChange?.(next);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const idx = tabs.findIndex((t) => t.value === value);
    if (idx === -1) return;
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = tabs.length - 1;
    if (nextIdx !== null) {
      event.preventDefault();
      const target = tabs[nextIdx];
      select(target.value);
      refs.current[target.value]?.focus();
    }
  };

  return (
    <div
      aria-label="Tabs"
      className={cn("relative isolate flex w-fit max-w-full gap-1 rounded-2xl border bg-card p-1.5 shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]", className)}
      onKeyDown={onKeyDown}
      onPointerLeave={() => setHovered(null)}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = value === tab.value;
        const isHovered = hovered === tab.value;
        return (
          <button
            aria-selected={isActive}
            className={cn(
              "relative cursor-pointer rounded-lg px-2.5 sm:px-3.5 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:scale-[0.98]",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
            key={tab.value}
            onClick={() => select(tab.value)}
            onPointerEnter={() => setHovered(tab.value)}
            ref={(node) => {
              refs.current[tab.value] = node;
            }}
            role="tab"
            tabIndex={isActive ? 0 : -1}
            type="button"
          >
            {isHovered && (
              <motion.span
                aria-hidden="true"
                className="bg-muted/70 absolute inset-0 -z-10 rounded-lg"
                layoutId={`${id}-hover-pill`}
                transition={PILL_SPRING}
              />
            )}
            <span className="relative">{tab.label}</span>
          </button>
        );
      })}
      <motion.span
        aria-hidden="true"
        className={cn(
          "absolute bottom-0.5 h-[3px] rounded-full shadow-[0_0_8px_rgba(37,99,235,0.45)]",
          indicatorClassName
        )}
        style={{ left, width }}
      />
    </div>
  );
};
