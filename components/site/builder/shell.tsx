"use client";

import { useState } from "react";

import { Builder } from "@/components/site/builder/builder";
import { Composer } from "@/components/site/builder/composer";

const MODES = [
  { blurb: "Compose sections, write your content, export a site", id: "own", label: "Build your own" },
  { blurb: "Restyle one of our four finished templates", id: "template", label: "Customise a template" },
] as const;

export const BuilderShell = () => {
  const [mode, setMode] = useState<(typeof MODES)[number]["id"]>("own");
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex h-12 items-center gap-1 border-b px-4" role="tablist">
        {MODES.map((item) => (
          <button
            aria-selected={mode === item.id}
            className={`h-8 cursor-pointer rounded-lg px-3 text-sm transition-colors ${mode === item.id ? "bg-foreground text-background font-medium" : "text-muted-foreground hover:text-foreground"}`}
            key={item.id}
            onClick={() => setMode(item.id)}
            role="tab"
            title={item.blurb}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
      {mode === "own" ? <Composer /> : <Builder />}
    </div>
  );
};
