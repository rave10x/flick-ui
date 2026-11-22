"use client";

import { useState } from "react";

import { LiquidLevel } from "@/registry/flick/liquid-level";

export const LiquidDemo = () => {
  const [value, setValue] = useState(64);

  return (
    <div className="flex flex-col items-center gap-5">
      <LiquidLevel label="Storage used" value={value} />
      <div className="flex gap-2">
        {[-20, 20].map((delta) => (
          <button
            className="bg-card hover:bg-accent h-9 cursor-pointer rounded-lg border px-3.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500"
            key={delta}
            onClick={() => setValue((current) => Math.min(100, Math.max(0, current + delta)))}
            type="button"
          >
            {delta > 0 ? "Add 20%" : "Remove 20%"}
          </button>
        ))}
      </div>
    </div>
  );
};
