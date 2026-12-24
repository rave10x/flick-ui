"use client";

import { PhoneOffIcon, PlayIcon, TimerIcon } from "lucide-react";
import { useState } from "react";

import { DirectionalButton } from "@/components/ui/directional-button";
import { DynamicIsland } from "@/components/ui/dynamic-island";
import type { IslandView } from "@/components/ui/dynamic-island";

const VIEWS: Record<string, IslandView> = {
  call: {
    content: (
      <div className="flex w-full items-center gap-3 px-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sky-700 text-xs font-semibold">MO</span>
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
    content: <span className="w-full text-center text-xs font-medium text-white/70">Ready</span>,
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

export default function HeroIsland() {
  const [state, setState] = useState("timer");

  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 sm:px-10 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col items-start gap-6">
        <h1 className="text-4xl leading-[1.01] font-semibold tracking-[-0.06em] text-balance sm:text-6xl">
          A little room for live updates.
        </h1>
        <p className="text-muted-foreground max-w-md text-lg text-pretty">
          Keep calls, timers and playback controls within reach, even when space is tight.
        </p>
        <div className="flex flex-wrap gap-2">
          {ORDER.map(view => (
            <DirectionalButton
              key={view}
              className="h-10 rounded-full px-4 capitalize aria-pressed:bg-blue-600 aria-pressed:text-white"
              aria-pressed={state === view}
              onClick={() => setState(view)}
            >
              {view}
            </DirectionalButton>
          ))}
        </div>
      </div>
      <div className="relative flex min-h-96 min-w-0 justify-center overflow-hidden rounded-[2rem] bg-[#c5dbfb] pt-10 [background-image:repeating-radial-gradient(circle_at_50%_120%,transparent_0_24px,#fff5_25px_26px)]">
        <div className="absolute top-10 flex h-[32rem] w-[350px] origin-top flex-col items-center gap-10 rounded-[3.5rem] border-[7px] border-zinc-950 bg-linear-to-br from-blue-500 via-blue-700 to-indigo-950 pt-3 text-white shadow-2xl ring-2 ring-zinc-400 max-sm:scale-[.78]">
          <div className="flex h-24 items-start justify-center">
            <DynamicIsland value={state} views={VIEWS} />
          </div>
          <div className="text-center">
            <p className="font-medium">Thursday, September 12</p>
            <p className="text-[6rem] leading-none font-semibold tracking-[-.07em]">9:41</p>
          </div>
        </div>
      </div>
    </section>
  );
}
