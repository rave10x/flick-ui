"use client";

import { motion } from "motion/react";
import { useState } from "react";

import { CopyButton } from "@/components/site/copy-button";

const MANAGERS = [
  { cmd: "npx", id: "npm", prefix: "shadcn@latest add" },
  { cmd: "pnpm", id: "pnpm", prefix: "dlx shadcn@latest add" },
  { cmd: "bunx", id: "bun", prefix: "--bun shadcn@latest add" },
] as const;

export const InstallCommand = ({ target }: { target: string }) => {
  const [active, setActive] = useState<(typeof MANAGERS)[number]["id"]>("npm");
  const current = MANAGERS.find((item) => item.id === active) ?? MANAGERS[0];
  const command = `${current.cmd} ${current.prefix} ${target}`;

  return (
    <div className="bg-card w-full max-w-xl min-w-0 overflow-hidden rounded-2xl border shadow-[0_12px_32px_-16px_rgba(17,19,24,0.12)]">
      <div className="border-border/70 flex items-center justify-between gap-3 border-b px-3.5 py-2.5">
        <div
          className="bg-muted/70 relative inline-flex rounded-lg border p-0.5 text-xs"
          role="tablist"
        >
          {MANAGERS.map((item) => (
            <button
              aria-selected={active === item.id}
              className="relative cursor-pointer rounded-md px-3 py-1 font-mono text-[11px] outline-none focus-visible:ring-2 focus-visible:ring-ring"
              key={item.id}
              onClick={() => setActive(item.id)}
              role="tab"
              type="button"
            >
              {active === item.id && (
                <motion.span
                  className="bg-background absolute inset-0 rounded-md border shadow-xs"
                  layoutId="install-tab"
                  transition={{ damping: 32, stiffness: 420, type: "spring" }}
                />
              )}
              <span
                className={`relative ${active === item.id ? "text-foreground font-semibold" : "text-muted-foreground"}`}
              >
                {item.id}
              </span>
            </button>
          ))}
        </div>
        <CopyButton className="size-8 shrink-0" value={command} />
      </div>
      <div className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] whitespace-nowrap">
        <span className="text-muted-foreground mr-2 select-none">$</span>
        <span className="text-foreground font-medium">{current.cmd}</span>{" "}
        <span className="text-muted-foreground">{current.prefix}</span>{" "}
        <span className="font-medium text-[#386BFF]">{target}</span>
      </div>
    </div>
  );
};
