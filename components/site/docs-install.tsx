"use client";

import { motion } from "motion/react";
import { useId, useState } from "react";

import { CopyButton } from "@/components/site/copy-button";
import { cn } from "@/lib/utils";

const MANAGERS = [
  { id: "npm", prefix: "npx shadcn@latest add" },
  { id: "pnpm", prefix: "pnpm dlx shadcn@latest add" },
  { id: "bun", prefix: "bunx --bun shadcn@latest add" },
  { id: "yarn", prefix: "yarn dlx shadcn@latest add" },
] as const;

export const DocsInstall = ({ target }: { target: string }) => {
  const [active, setActive] = useState<(typeof MANAGERS)[number]["id"]>("npm");
  const id = useId();
  const current = MANAGERS.find((item) => item.id === active) ?? MANAGERS[0];
  const command = `${current.prefix} ${target}`;

  return (
    <div className="bg-card overflow-hidden rounded-2xl border">
      <div className="bg-muted/40 flex items-center justify-between gap-2 border-b px-3 py-2">
        <div className="flex items-center gap-1" role="tablist">
          {MANAGERS.map((item) => (
            <button
              aria-selected={active === item.id}
              className={cn(
                "relative cursor-pointer rounded-md px-2.5 py-1 font-mono text-xs transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                active === item.id
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
              key={item.id}
              onClick={() => setActive(item.id)}
              role="tab"
              type="button"
            >
              {active === item.id && (
                <motion.span
                  className="bg-background absolute inset-0 rounded-md border shadow-xs"
                  layoutId={`${id}-mgr`}
                  transition={{ damping: 32, stiffness: 420, type: "spring" }}
                />
              )}
              <span className="relative">{item.id}</span>
            </button>
          ))}
        </div>
        <CopyButton className="size-8" value={command} />
      </div>
      <div className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] whitespace-nowrap">
        <span className="text-muted-foreground mr-2 select-none">$</span>
        <span className="text-foreground">{command}</span>
      </div>
    </div>
  );
};
