"use client";

import { motion } from "motion/react";
import { useState } from "react";

import { CopyButton } from "@/components/site/copy-button";

const MANAGERS = [
  { id: "npx", prefix: "npx shadcn@latest add" },
  { id: "pnpm", prefix: "pnpm dlx shadcn@latest add" },
  { id: "bun", prefix: "bunx --bun shadcn@latest add" },
] as const;

export const InstallCommand = ({ url }: { url: string }) => {
  const [active, setActive] = useState<(typeof MANAGERS)[number]["id"]>("npx");
  const current = MANAGERS.find((item) => item.id === active) ?? MANAGERS[0];
  const command = `${current.prefix} ${url}`;

  return (
    <div className="bg-card w-full max-w-xl min-w-0 overflow-hidden rounded-xl border shadow-sm">
      <div className="flex items-center justify-between border-b px-3 py-2">
        <div className="bg-muted relative flex rounded-lg p-0.5 text-xs" role="tablist">
          {MANAGERS.map((item) => (
            <button
              aria-selected={active === item.id}
              className="relative cursor-pointer rounded-md px-3 py-1 font-mono"
              key={item.id}
              onClick={() => setActive(item.id)}
              role="tab"
              type="button"
            >
              {active === item.id && (
                <motion.span
                  className="bg-card absolute inset-0 rounded-md shadow-sm"
                  layoutId="install-tab"
                  transition={{ damping: 32, stiffness: 420, type: "spring" }}
                />
              )}
              <span
                className={`relative ${active === item.id ? "text-foreground" : "text-muted-foreground"}`}
              >
                {item.id}
              </span>
            </button>
          ))}
        </div>
        <CopyButton className="size-8" value={command} />
      </div>
      <div className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] whitespace-nowrap">
        <span className="text-primary mr-2 select-none">$</span>
        {command}
      </div>
    </div>
  );
};
