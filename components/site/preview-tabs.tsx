"use client";

import { motion } from "motion/react";
import { useId, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const PreviewTabs = ({
  code,
  preview,
}: {
  code: ReactNode;
  preview: ReactNode;
}) => {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const id = useId();

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-muted flex w-fit gap-1 rounded-lg p-1" role="tablist">
        {(["preview", "code"] as const).map((name) => (
          <button
            aria-selected={tab === name}
            className={cn(
              "relative cursor-pointer rounded-md px-3.5 py-1.5 text-sm font-medium capitalize outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500",
              tab === name ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
            key={name}
            onClick={() => setTab(name)}
            role="tab"
            type="button"
          >
            {tab === name && (
              <motion.span
                className="bg-background absolute inset-0 rounded-md shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                layoutId={`${id}-pill`}
                transition={{ damping: 34, stiffness: 420, type: "spring" }}
              />
            )}
            <span className="relative">{name}</span>
          </button>
        ))}
      </div>
      <div hidden={tab !== "preview"} role="tabpanel">
        {preview}
      </div>
      <div hidden={tab !== "code"} role="tabpanel">
        {code}
      </div>
    </div>
  );
};
