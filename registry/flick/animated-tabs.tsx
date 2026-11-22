"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

export interface AnimatedTab {
  content?: React.ReactNode;
  label: string;
  value: string;
}

export interface AnimatedTabsProps {
  className?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  tabs: AnimatedTab[];
}

export const AnimatedTabs = ({
  className,
  defaultValue,
  onValueChange,
  tabs,
}: AnimatedTabsProps) => {
  const groupId = React.useId();
  const [value, setValue] = React.useState(defaultValue ?? tabs[0]?.value);
  const active = tabs.find((tab) => tab.value === value);

  const select = (next: string) => {
    setValue(next);
    onValueChange?.(next);
  };

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    const offset = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (offset === undefined) {
      return;
    }
    event.preventDefault();
    const next = tabs[(index + offset + tabs.length) % tabs.length];
    select(next.value);
    document.getElementById(`${groupId}-${next.value}`)?.focus();
  };

  return (
    <div className={cn("flex w-full flex-col gap-4", className)}>
      <div
        aria-label="Tabs"
        className="bg-muted flex w-fit gap-1 rounded-full p-1"
        role="tablist"
      >
        {tabs.map((tab, index) => {
          const selected = tab.value === value;
          return (
            <button
              aria-selected={selected}
              className={cn(
                "relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                selected ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
              id={`${groupId}-${tab.value}`}
              key={tab.value}
              onClick={() => select(tab.value)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              role="tab"
              tabIndex={selected ? 0 : -1}
              type="button"
            >
              {selected && (
                <motion.span
                  className="bg-background absolute inset-0 rounded-full shadow-sm"
                  layoutId={`${groupId}-pill`}
                  transition={{ damping: 32, stiffness: 420, type: "spring" }}
                />
              )}
              <span className="relative">{tab.label}</span>
            </button>
          );
        })}
      </div>
      {active?.content && (
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            aria-labelledby={`${groupId}-${active.value}`}
            exit={{ opacity: 0, y: -6 }}
            initial={{ opacity: 0, y: 8 }}
            key={active.value}
            role="tabpanel"
            transition={{ duration: 0.18 }}
          >
            {active.content}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};
