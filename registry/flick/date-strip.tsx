"use client";

import { motion } from "motion/react";
import { useId, useMemo, useState } from "react";

import { cn } from "@/lib/utils";

export interface DateStripProps {
  className?: string;
  /** Number of days to show. */
  days?: number;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** First day, as YYYY-MM-DD. */
  start: string;
}

const iso = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

/** A swipeable row of days with a pill that glides to the selection. */
export const DateStrip = ({
  className,
  days = 21,
  defaultValue,
  onValueChange,
  start,
}: DateStripProps) => {
  const id = useId();
  const dates = useMemo(
    () =>
      Array.from({ length: days }, (_, index) => {
        const date = new Date(`${start}T00:00:00`);
        date.setDate(date.getDate() + index);
        return date;
      }),
    [days, start]
  );
  const [value, setValue] = useState(defaultValue ?? iso(dates[0]));
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short" });
  const month = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });
  const selected = dates.find((date) => iso(date) === value) ?? dates[0];

  const select = (date: Date, node: HTMLElement) => {
    setValue(iso(date));
    onValueChange?.(iso(date));
    node.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  return (
    <div className={cn("flex w-full max-w-sm flex-col gap-3 rounded-3xl border bg-card p-4 shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]", className)}>
      <p className="px-1 text-base font-semibold tracking-tight">{month.format(selected)}</p>
      <div
        aria-label="Choose a day"
        className="flex snap-x gap-1.5 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="radiogroup"
      >
        {dates.map((date) => {
          const key = iso(date);
          const active = key === value;
          return (
            <button
              aria-checked={active}
              className={cn(
                "relative flex w-14 shrink-0 snap-center cursor-pointer flex-col items-center gap-1 rounded-xl px-2 py-2.5 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500",
                active ? "text-white" : "text-muted-foreground hover:text-foreground"
              )}
              key={key}
              onClick={(event) => select(date, event.currentTarget)}
              role="radio"
              type="button"
            >
              {active && (
                <motion.span
                  className="absolute inset-0 rounded-xl bg-blue-600 ring-1 ring-inset ring-black/10 shadow-[0_8px_18px_-6px_rgb(37_99_235/0.6)]"
                  layoutId={`${id}-pill`}
                  transition={{ damping: 30, stiffness: 420, type: "spring" }}
                />
              )}
              <span className="relative text-xs font-medium">{weekday.format(date)}</span>
              <span className="relative text-xl font-semibold tabular-nums">
                {date.getDate()}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
