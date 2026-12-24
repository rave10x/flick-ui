"use client";

import { motion } from "motion/react";
import { useState } from "react";

import { CopyButton } from "@/components/site/copy-button";

const MANAGERS = [
  { id: "npx", prefix: "npx shadcn@latest add" },
  { id: "pnpm", prefix: "pnpm dlx shadcn@latest add" },
  { id: "bun", prefix: "bunx --bun shadcn@latest add" },
] as const;

export const InstallCommand = ({ target }: { target: string }) => {
  const [active, setActive] = useState<(typeof MANAGERS)[number]["id"]>("npx");
  const current = MANAGERS.find((item) => item.id === active) ?? MANAGERS[0];
  const command = `${current.prefix} ${target}`;

  return (
    <div className="bg-card w-full max-w-xl min-w-0 overflow-hidden rounded-2xl border shadow-sm">
      <div className="flex items-center justify-between gap-3 px-3.5 pt-3">
        <div
          className="bg-muted/60 relative inline-flex rounded-full border p-0.5 text-xs"
          role="tablist"
        >
          {MANAGERS.map((item) => (
            <button
              aria-selected={active === item.id}
              className="relative cursor-pointer rounded-full px-3.5 py-1 font-mono outline-none focus-visible:ring-2 focus-visible:ring-ring"
              key={item.id}
              onClick={() => setActive(item.id)}
              role="tab"
              type="button"
            >
              {active === item.id && (
                <motion.span
                  className="bg-background absolute inset-0 rounded-full border shadow-sm"
                  layoutId="install-tab"
                  transition={{ damping: 32, stiffness: 420, type: "spring" }}
                />
              )}
              <span className={`relative ${active === item.id ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                {item.id}
              </span>
            </button>
          ))}
        </div>
        <CopyButton className="size-8 shrink-0" value={command} />
      </div>
      <div className="overflow-x-auto px-4 pt-3.5 pb-4 font-mono text-[13px] whitespace-nowrap">
        <span className="text-muted-foreground mr-2 select-none">$</span>
        <span className="text-muted-foreground">{current.prefix} </span>
        <span className="text-foreground font-medium">{target}</span>
      </div>
    </div>
  );
};
