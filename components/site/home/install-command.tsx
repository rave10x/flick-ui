"use client";

import { motion } from "motion/react";
import { useState } from "react";

import { CopyButton } from "@/components/site/copy-button";

const MANAGERS = [
  { id: "npx", prefix: "npx shadcn@latest add" },
  { id: "pnpm", prefix: "pnpm dlx shadcn@latest add" },
  { id: "bun", prefix: "bunx --bun shadcn@latest add" },
] as const;

const CORNERS = ["-left-[3px] -top-[3px]", "-right-[3px] -top-[3px]", "-bottom-[3px] -left-[3px]", "-bottom-[3px] -right-[3px]"];

/** The install URL, drawn like a design-tool selection so it reads as the thing you are adding. */
const Selected = ({ children }: { children: string }) => (
  <span className="relative mx-1.5 inline-block px-2 py-0.5">
    <span
      aria-hidden
      className="absolute inset-0 border border-blue-500/70 [background-image:repeating-linear-gradient(135deg,rgb(59_130_246/0.16)_0_1px,transparent_1px_5px)]"
    >
      {CORNERS.map((position) => (
        <span className={`bg-background absolute size-[6px] border border-blue-500 ${position}`} key={position} />
      ))}
    </span>
    <span className="text-foreground relative font-medium">{children}</span>
  </span>
);

export const InstallCommand = ({ url }: { url: string }) => {
  const [active, setActive] = useState<(typeof MANAGERS)[number]["id"]>("npx");
  const current = MANAGERS.find((item) => item.id === active) ?? MANAGERS[0];
  const command = `${current.prefix} ${url}`;

  return (
    <div className="bg-card/80 w-full max-w-xl min-w-0 overflow-hidden rounded-2xl border shadow-[0_1px_0_rgb(255_255_255/0.6)_inset,0_24px_48px_-32px_rgb(15_23_42/0.35)] backdrop-blur">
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
      <div className="overflow-x-auto px-4 pt-4 pb-5 font-mono text-[13.5px] whitespace-nowrap [scrollbar-width:none] [mask-image:linear-gradient(to_right,#000_calc(100%-40px),transparent)] [&::-webkit-scrollbar]:hidden">
        <span className="text-muted-foreground mr-2 select-none">$</span>
        <span className="text-muted-foreground">{current.prefix}</span>
        <Selected>{url.split("/").pop()?.replace(".json", "") ?? url}</Selected>
      </div>
    </div>
  );
};
