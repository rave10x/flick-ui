"use client";

import { ArrowRightIcon, PhoneOffIcon, PlayIcon, TimerIcon } from "lucide-react";
import { useEffect, useState } from "react";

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

  useEffect(() => {
    const timer = setInterval(
      () => setState((current) => ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]),
      2800
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col items-start gap-6">
        <h1 className="text-5xl font-bold tracking-tight text-balance sm:text-6xl">
          Your product, with a pulse.
        </h1>
        <p className="text-muted-foreground max-w-md text-lg text-pretty">
          Interactions that make every tap, drag and hold feel intentional. Copy them in and ship.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <DirectionalButton>Get started</DirectionalButton>
          <a
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
            href="#docs"
          >
            Read the docs
            <ArrowRightIcon className="size-4" />
          </a>
        </div>
      </div>
      <div className="bg-card flex min-h-80 items-start justify-center rounded-2xl border p-8 [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_9%,transparent)_1px,transparent_1px)] [background-size:22px_22px]">
        <DynamicIsland value={state} views={VIEWS} />
      </div>
    </section>
  );
}
