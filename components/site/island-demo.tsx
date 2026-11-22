"use client";

import { PhoneOffIcon, PlayIcon, TimerIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { DynamicIsland } from "@/registry/flick/dynamic-island";
import type { IslandView } from "@/registry/flick/dynamic-island";

const VIEWS: Record<string, IslandView> = {
  call: {
    content: (
      <div className="flex w-full items-center gap-3 px-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sky-700 text-xs font-semibold">
          MO
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-sm font-medium">Mira Okafor</span>
          <span className="block text-xs text-white/60">Calling</span>
        </span>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-red-600">
          <PhoneOffIcon className="size-4" />
        </span>
      </div>
    ),
    height: 60,
    width: 290,
  },
  idle: {
    content: (
      <span className="w-full text-center text-xs font-medium text-white/70">
        Ready
      </span>
    ),
    height: 36,
    width: 128,
  },
  music: {
    content: (
      <div className="flex w-full flex-col gap-2.5 px-4">
        <div className="flex items-center gap-3">
          <span className="size-10 shrink-0 rounded-lg bg-gradient-to-br from-blue-500 to-sky-700" />
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-sm font-medium">Low Tide</span>
            <span className="block text-xs text-white/60">Ana Ferreira</span>
          </span>
          <PlayIcon className="size-5 shrink-0 fill-white" />
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-2/5 rounded-full bg-blue-400" />
        </div>
      </div>
    ),
    height: 92,
    width: 300,
  },
  timer: {
    content: (
      <div className="flex w-full items-center gap-3 px-4">
        <TimerIcon className="size-5 shrink-0 text-blue-400" />
        <span className="flex-1 text-sm font-medium">Focus</span>
        <span className="font-mono text-sm tabular-nums">04:32</span>
      </div>
    ),
    height: 52,
    width: 220,
  },
};

const ORDER = ["idle", "timer", "music", "call"];
const CYCLE_MS = 2800;

export const IslandDemo = ({
  auto = false,
  controls = true,
}: {
  auto?: boolean;
  controls?: boolean;
}) => {
  const [value, setValue] = useState("timer");

  useEffect(() => {
    if (!auto) {
      return;
    }
    const timer = setInterval(
      () => setValue((current) => ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]),
      CYCLE_MS
    );
    return () => clearInterval(timer);
  }, [auto]);

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="flex h-[100px] items-start">
        <DynamicIsland value={value} views={VIEWS} />
      </div>
      {controls && (
        <div className="flex flex-wrap justify-center gap-2">
          {ORDER.map((key) => (
            <button
              aria-pressed={value === key}
              className={cn(
                "h-9 cursor-pointer rounded-lg border px-3.5 text-sm font-medium capitalize outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500",
                value === key
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "bg-card text-muted-foreground hover:text-foreground"
              )}
              key={key}
              onClick={() => setValue(key)}
              type="button"
            >
              {key}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
