"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import { PullCord } from "@/registry/flick/pull-cord";

export const LampDemo = () => {
  const [on, setOn] = useState(false);

  return (
    <div className="flex items-start gap-3 pt-2">
      <div className="flex w-40 flex-col items-center">
        <div
          className={cn(
            "h-14 w-28 rounded-t-[3rem] border-b-4 transition-colors duration-300",
            on ? "border-amber-200 bg-amber-300" : "border-zinc-500 bg-zinc-600"
          )}
          style={{ clipPath: "polygon(18% 0, 82% 0, 100% 100%, 0 100%)" }}
        />
        <div
          className={cn(
            "h-24 w-36 transition-opacity duration-300",
            on ? "opacity-100" : "opacity-0"
          )}
          style={{
            background: "linear-gradient(to bottom, rgb(253 230 138 / 0.5), transparent)",
            clipPath: "polygon(20% 0, 80% 0, 100% 100%, 0 100%)",
          }}
        />
        <p className="text-muted-foreground mt-2 text-sm">{on ? "On" : "Off"}</p>
      </div>
      <PullCord length={44} onPull={() => setOn((value) => !value)} />
    </div>
  );
};
