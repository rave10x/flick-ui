"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import { SplitFlap } from "@/registry/flick/split-flap";

const CITIES = ["LONDON", "TOKYO", "MUMBAI", "BERLIN", "LISBON"];

export const FlapDemo = () => {
  const [city, setCity] = useState(CITIES[0]);

  return (
    <div className="flex flex-col items-center gap-6">
      <SplitFlap length={6} value={city} />
      <div className="flex flex-wrap justify-center gap-2">
        {CITIES.map((name) => (
          <button
            aria-pressed={city === name}
            className={cn(
              "h-9 cursor-pointer rounded-lg border px-3.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500",
              city === name
                ? "border-blue-600 bg-blue-600 text-white"
                : "bg-card text-muted-foreground hover:text-foreground"
            )}
            key={name}
            onClick={() => setCity(name)}
            type="button"
          >
            {name.charAt(0) + name.slice(1).toLowerCase()}
          </button>
        ))}
      </div>
    </div>
  );
};
