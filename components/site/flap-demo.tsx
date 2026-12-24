"use client";

import { PlaneTakeoff } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { SplitFlap } from "@/registry/flick/split-flap";

const CITIES = ["LONDON", "TOKYO", "MUMBAI", "BERLIN", "LISBON"];

export const FlapDemo = () => {
  const [city, setCity] = useState(CITIES[0]);

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-6">
      <div className="w-full max-w-[344px] rounded-2xl border border-zinc-950 bg-zinc-800 p-4 shadow-[inset_0_1px_0_#ffffff38,0_3px_0_#161616,0_14px_20px_-8px_#0005]">
        <div className="mb-3 flex items-center justify-between text-amber-300">
          <span className="inline-flex items-center gap-2 text-sm font-medium"><PlaneTakeoff size={17} /> Departure</span>
          <span className="font-mono text-xs">Gate {["A8","B4","C9","A3","B5"][CITIES.indexOf(city)]}</span>
        </div>
        <SplitFlap className="flex w-full justify-center rounded-xl bg-black p-1.5 [&>span]:min-w-0" length={6} value={city} />
      </div>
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
