"use client";

import { useState } from "react";

import { CopyButton } from "@/components/site/copy-button";
import { PropsTable, type PropDoc } from "@/components/site/props-table";
import { cn } from "@/lib/utils";
import {
  FluidNotch,
  type FluidNotchQuestion,
  type FluidNotchVariant,
} from "@/registry/flick/fluid-notch";

const QUESTIONS: FluidNotchQuestion[] = [
  {
    category: "Onboarding",
    id: "pace",
    options: ["Effortless", "Took a moment", "Needs trimming"],
    prompt: "How did the setup flow feel on first launch?",
  },
  {
    category: "Motion",
    id: "timing",
    options: ["Snappy & natural", "A little slow", "Too bouncy"],
    prompt: "Do the card transitions match your pacing?",
  },
  {
    category: "Layout",
    id: "density",
    options: ["Just right", "Too sparse", "Too dense"],
    prompt: "How does the spacing read on your screen?",
  },
  {
    category: "Ship Check",
    id: "ready",
    options: ["Ready to ship", "One more polish pass"],
    prompt: "Approve this build for production?",
  },
];

const NOTCH_PROPS: PropDoc[] = [
  {
    default: "—",
    description: "Ordered queue of single-focus questions with id, prompt, options, and optional category.",
    name: "questions",
    required: true,
    type: "FluidNotchQuestion[]",
  },
  {
    default: '"Review"',
    description: "Label displayed on the collapsed dark notch.",
    name: "title",
    type: "string",
  },
  {
    default: "true",
    description: "Fold the grainy card back into the dark notch after each answer before decrementing the queue.",
    name: "foldOnAnswer",
    type: "boolean",
  },
  {
    default: '"default"',
    description: 'Footprint preset: "default" | "compact" | "floating".',
    name: "variant",
    type: "FluidNotchVariant",
  },
  {
    default: '"#3b82f6"',
    description: "Accent hex color for the notch status dot, step bar, and selected chip.",
    name: "accent",
    type: "string",
  },
  {
    default: "false",
    description: "Start expanded into the grainy card on mount.",
    name: "defaultOpen",
    type: "boolean",
  },
  {
    default: "—",
    description: "Callback fired after each answer with (question, answer, remaining).",
    name: "onAnswer",
    type: "function",
  },
  {
    default: "—",
    description: "Callback fired once the final question is answered.",
    name: "onComplete",
    type: "(answers) => void",
  },
  {
    default: "—",
    description: "Callback fired when the queue is reset.",
    name: "onReset",
    type: "() => void",
  },
];

const ACCENTS = [
  { hex: "#3b82f6", label: "Blue" },
  { hex: "#10b981", label: "Emerald" },
  { hex: "#f59e0b", label: "Amber" },
  { hex: "#ec4899", label: "Rose" },
] as const;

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

export const FluidNotchDemo = () => {
  const [foldOnAnswer, setFoldOnAnswer] = useState(true);
  const [log, setLog] = useState<string[]>([]);

  return (
    <div className="@container flex w-full max-w-md flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          aria-pressed={foldOnAnswer}
          className={cn(
            "cursor-pointer rounded-xl border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors",
            foldOnAnswer
              ? "border-blue-500/35 bg-blue-500/10 text-blue-600 dark:text-blue-400"
              : "bg-card text-muted-foreground hover:text-foreground"
          )}
          onClick={() => setFoldOnAnswer((v) => !v)}
          type="button"
        >
          Fold after answer: {foldOnAnswer ? "ON" : "OFF"}
        </button>
      </div>

      {/* Anchored notch stage */}
      <div className="bg-background/80 relative flex min-h-[21rem] w-full flex-col items-center justify-start rounded-2xl border p-4 shadow-xs">
        <FluidNotch
          foldOnAnswer={foldOnAnswer}
          onAnswer={(q, ans, rem) =>
            setLog((prev) => [
              `${q.category ?? q.id}: "${ans}" (${rem} left)`,
              ...prev.slice(0, 2),
            ])
          }
          onReset={() => setLog([])}
          questions={QUESTIONS}
          title="Quick review"
        />

        {log.length > 0 && (
          <div className="mt-auto w-full border-t pt-3">
            <p className="text-muted-foreground mb-1.5 font-mono text-[10px] uppercase">
              Recent answers
            </p>
            <ul className="space-y-1 font-mono text-[11px]">
              {log.map((entry) => (
                <li className="text-muted-foreground truncate" key={entry}>
                  ✓ {entry}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p className="text-muted-foreground text-center font-mono text-[11px]">
        Click the dark notch to melt open · Pick an answer to fold back
      </p>
    </div>
  );
};

export const FluidNotchDocs = () => {
  const [variant, setVariant] = useState<FluidNotchVariant>("default");
  const [foldOnAnswer, setFoldOnAnswer] = useState(true);
  const [accent, setAccent] = useState<string>(ACCENTS[0].hex);

  const customSnippet = `<FluidNotch
  title="Quick review"
  variant="${variant}"
  accent="${accent}"
  foldOnAnswer={${foldOnAnswer}}
  questions={questions}
  onAnswer={(q, answer, remaining) => console.log(q.id, answer, remaining)}
/>`;

  return (
    <div className="flex flex-col gap-12 border-t pt-10">
      {/* How & Where to Use */}
      <section className="flex scroll-mt-24 flex-col gap-5" id="how-to-use">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            How &amp; where to use
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Keep micro-feedback and review queues tucked away until someone taps the notch.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              badge: "01 · Design & PR Review",
              text: "Anchor a floating notch at the top of staging previews so reviewers answer one sign-off check at a time.",
              title: "Staging Sign-Off Queues",
            },
            {
              badge: "02 · Product Feedback",
              text: "Replace intrusive full-screen survey modals with a quiet dark notch that folds away after a single tap.",
              title: "In-App Pulse Checks",
            },
            {
              badge: "03 · Onboarding",
              text: "Ask 3–4 setup preferences one question at a time without overwhelming new users with a long form.",
              title: "Progressive Preferences",
            },
            {
              badge: "04 · AI Evaluations",
              text: "Let users rate response quality or confirm follow-up actions directly from a top-bar notch.",
              title: "Assistant Check-Ins",
            },
          ].map((item) => (
            <div className="bg-card rounded-2xl border p-5" key={item.title}>
              <span className="text-muted-foreground font-mono text-[11px] uppercase">
                {item.badge}
              </span>
              <h3 className="mt-1.5 text-sm font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Customization playground */}
      <section className="flex scroll-mt-24 flex-col gap-4" id="playground">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">
            Customization playground
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Test compact vs. default footprints, accent colors, and fold behavior live.
          </p>
        </div>

        <div className="bg-card grid gap-6 rounded-2xl border p-4 sm:p-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="bg-muted/30 flex min-h-[22rem] items-start justify-center rounded-xl border p-4 sm:p-8">
            <FluidNotch
              accent={accent}
              foldOnAnswer={foldOnAnswer}
              questions={QUESTIONS}
              variant={variant}
            />
          </div>

          <div className="flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <div>
                <p className="mb-2 text-xs font-medium">Variant</p>
                <div className="grid grid-cols-3 gap-2">
                  {(["default", "compact", "floating"] as const).map((v) => (
                    <button
                      aria-pressed={variant === v}
                      className={cn(
                        "cursor-pointer rounded-xl border px-3 py-2 font-mono text-xs capitalize transition-colors",
                        variant === v
                          ? "border-blue-500/50 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                          : "bg-muted/40 text-muted-foreground hover:text-foreground"
                      )}
                      key={v}
                      onClick={() => setVariant(v)}
                      type="button"
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-medium">Accent dot &amp; bar</p>
                <div className="flex flex-wrap gap-2">
                  {ACCENTS.map((item) => (
                    <button
                      aria-label={item.label}
                      aria-pressed={accent === item.hex}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors",
                        accent === item.hex
                          ? "bg-background text-foreground border-foreground/30 shadow-xs"
                          : "bg-muted/40 text-muted-foreground hover:text-foreground"
                      )}
                      key={item.hex}
                      onClick={() => setAccent(item.hex)}
                      type="button"
                    >
                      <span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: item.hex }}
                      />
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t pt-4">
              <button
                aria-pressed={foldOnAnswer}
                className="bg-muted/50 hover:bg-muted flex w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors"
                onClick={() => setFoldOnAnswer((v) => !v)}
                type="button"
              >
                <span>Fold after answering</span>
                <span className="text-blue-600 dark:text-blue-400 font-mono">
                  {foldOnAnswer ? "ON" : "OFF"}
                </span>
              </button>
            </div>
          </div>
        </div>

        <SnippetBlock code={customSnippet} />
      </section>

      <PropsTable
        description="Props accepted by FluidNotch."
        props={NOTCH_PROPS}
      />
    </div>
  );
};
