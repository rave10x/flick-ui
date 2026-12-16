"use client";

import { useState } from "react";

import { CopyButton } from "@/components/site/copy-button";
import { PropsTable, type PropDoc } from "@/components/site/props-table";
import { cn } from "@/lib/utils";
import { FlikSlider } from "@/registry/flick/flik-slider";
import { FlikWaveform } from "@/registry/flick/flik-waveform";
import type { FlikWaveformVariant } from "@/registry/flick/flik-waveform";

const WAVEFORM_PROPS: PropDoc[] = [
  {
    default: '"player"',
    description: 'Interaction and layout preset: "player" | "voice" | "compact".',
    name: "variant",
    type: "FlikWaveformVariant",
  },
  {
    default: "44 (28 compact)",
    description: "Number of vertical frequency bars rendered across the capsule.",
    name: "barCount",
    type: "number",
  },
  {
    default: "38",
    description: "Duration in seconds for synthetic playback when no src URL is supplied.",
    name: "duration",
    type: "number",
  },
  {
    default: "—",
    description: "Optional audio file URL bound directly to a native HTMLAudioElement.",
    name: "src",
    type: "string",
  },
  {
    default: "auto",
    description: "Optional normalized peak heights (0.15–1) for deterministic waveform rendering.",
    name: "peaks",
    type: "number[]",
  },
  {
    default: "true",
    description: "Enable pointer-proximity magnetic wave inflation and timestamp hover badge.",
    name: "magneticHover",
    type: "boolean",
  },
  {
    default: "true",
    description: "Display the 1x / 1.5x / 2x playback rate toggle in player mode.",
    name: "showSpeedControl",
    type: "boolean",
  },
  {
    default: "false",
    description: "Start playback or live voice oscillation immediately on mount.",
    name: "initialPlaying",
    type: "boolean",
  },
  {
    default: '"Session recording"',
    description: "Heading displayed in player and voice variants.",
    name: "title",
    type: "string",
  },
  {
    default: '"Voice synthesis"',
    description: "Secondary metadata or speaker label displayed below the title.",
    name: "subtitle",
    type: "string",
  },
  {
    default: "—",
    description: "Callbacks fired when playback state or scrub progress (0–1) changes.",
    name: "onPlayingChange / onProgressChange",
    type: "function",
  },
];

const VARIANTS: { id: FlikWaveformVariant; label: string }[] = [
  { id: "player", label: "Player" },
  { id: "voice", label: "Voice AI" },
  { id: "compact", label: "Compact" },
];

const SnippetBlock = ({ code }: { code: string }) => (
  <div className="bg-card relative overflow-hidden rounded-xl border">
    <div className="absolute top-1.5 right-1.5 z-10">
      <CopyButton value={code} />
    </div>
    <pre className="overflow-x-auto p-4 pr-12 font-mono text-[12.5px] leading-relaxed">
      <code>{code}</code>
    </pre>
  </div>
);

export const FlikWaveformDemo = () => {
  const [variant, setVariant] = useState<FlikWaveformVariant>("player");

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div
        aria-label="Flik Waveform variants"
        className="bg-muted/80 inline-flex gap-1 rounded-xl border p-1"
        role="tablist"
      >
        {VARIANTS.map((item) => (
          <button
            aria-selected={variant === item.id}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
              variant === item.id
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
            key={item.id}
            onClick={() => setVariant(item.id)}
            role="tab"
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>

      <FlikWaveform
        key={variant}
        subtitle={
          variant === "voice" ? "Assistant stream · Neural v4" : "Design Critique · Note 04"
        }
        title={variant === "voice" ? "AI Voice Agent" : "Morning Standup Brief"}
        variant={variant}
      />

      <p className="text-muted-foreground text-center font-mono text-[11px]">
        {variant === "voice"
          ? "Click mic button to toggle live oscillation · Zero idle CPU when paused"
          : "Hover bars for magnetic ripple · Drag to scrub · Space to play/pause"}
      </p>
    </div>
  );
};

export const FlikWaveformDocs = () => {
  const [barCount, setBarCount] = useState(44);
  const [duration, setDuration] = useState(38);
  const [magneticHover, setMagneticHover] = useState(true);
  const [showSpeedControl, setShowSpeedControl] = useState(true);

  const customSnippet = `<FlikWaveform
  title="Product Sync"
  subtitle="Elena · 48 kHz"
  barCount={${barCount}}
  duration={${duration}}
  magneticHover={${magneticHover}}
  showSpeedControl={${showSpeedControl}}
/>`;

  return (
    <div className="flex flex-col gap-12 border-t pt-10">
      {/* Voice AI & Compact inline examples */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="examples">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Voice AI &amp; inline chat capsules
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Built for AI voice assistants, meeting transcripts, and modern messaging threads.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-card flex flex-col items-center justify-center gap-4 rounded-2xl border p-6">
            <FlikWaveform
              subtitle="Streaming · Low latency"
              title="Voice Assistant"
              variant="voice"
            />
          </div>
          <div className="bg-card flex flex-col items-center justify-center gap-4 rounded-2xl border p-6">
            <FlikWaveform duration={24} variant="compact" />
            <p className="text-muted-foreground font-mono text-[11px]">
              Compact pill for chat bubbles &amp; comments
            </p>
          </div>
        </div>
      </section>

      {/* Customization playground */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="playground">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Customization playground
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Tune bar density, duration, magnetic ripple, and playback controls live.
          </p>
        </div>

        <div className="bg-card grid gap-6 rounded-2xl border p-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="bg-muted/30 flex items-center justify-center rounded-xl border p-6">
            <FlikWaveform
              barCount={barCount}
              duration={duration}
              magneticHover={magneticHover}
              showSpeedControl={showSpeedControl}
              subtitle="Elena · 48 kHz"
              title="Product Sync"
            />
          </div>

          <div className="flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <FlikSlider
                label="Bar density"
                max={56}
                min={20}
                onValueChange={setBarCount}
                step={4}
                value={barCount}
              />
              <FlikSlider
                label="Duration"
                max={120}
                min={10}
                onValueChange={setDuration}
                step={2}
                unit="s"
                value={duration}
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 border-t pt-4 text-xs">
              <button
                aria-pressed={magneticHover}
                className="bg-muted/50 hover:bg-muted flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 font-medium transition-colors"
                onClick={() => setMagneticHover((v) => !v)}
                type="button"
              >
                <span>Magnetic hover</span>
                <span className="text-blue-600 dark:text-blue-400 font-mono">
                  {magneticHover ? "ON" : "OFF"}
                </span>
              </button>

              <button
                aria-pressed={showSpeedControl}
                className="bg-muted/50 hover:bg-muted flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 font-medium transition-colors"
                onClick={() => setShowSpeedControl((v) => !v)}
                type="button"
              >
                <span>Speed pill</span>
                <span className="text-blue-600 dark:text-blue-400 font-mono">
                  {showSpeedControl ? "ON" : "OFF"}
                </span>
              </button>
            </div>
          </div>
        </div>

        <SnippetBlock code={customSnippet} />
      </section>

      <PropsTable
        description="Props accepted by FlikWaveform."
        props={WAVEFORM_PROPS}
      />
    </div>
  );
};
