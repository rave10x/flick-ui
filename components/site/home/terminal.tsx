"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { DashedRule, Frame, SectionBadge, Select } from "@/components/site/home/ui";

const LINES = [
  { dim: false, text: "✔ Checking registry." },
  { dim: false, text: "✔ Installing dependencies." },
  { dim: false, text: "✔ Created 1 file:" },
  { dim: true, text: "  - components/ui/slide-to-confirm.tsx" },
];

export const Terminal = ({ command }: { command: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-80px", once: true });
  const [typed, setTyped] = useState(0);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) {
      return;
    }
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timer = setTimeout(() => {
        setTyped(command.length);
        setShown(LINES.length);
      }, 0);
      return () => clearTimeout(timer);
    }
    const type = (n: number) => {
      if (cancelled) {
        return;
      }
      setTyped(n);
      if (n < command.length) {
        timer = setTimeout(() => type(n + 1), 24);
      } else {
        const reveal = (k: number) => {
          if (cancelled) {
            return;
          }
          setShown(k);
          if (k < LINES.length) {
            timer = setTimeout(() => reveal(k + 1), 420);
          }
        };
        timer = setTimeout(() => reveal(1), 500);
      }
    };
    type(0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [inView, command]);

  return (
    <section>
      <DashedRule />
      <Frame className="grid items-center gap-12 px-6 py-24 md:px-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col items-start gap-5">
          <SectionBadge label="How it works" />
          <h2 className="text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-5xl">
            Copy, paste, and <Select>own it</Select>
          </h2>
          <p className="text-muted-foreground max-w-md text-lg text-pretty">
            Components are copied into your repo, so there is no wrapper package to keep updated. Run one command, import the file, and change anything you like.
          </p>
          <ol className="text-muted-foreground mt-2 space-y-3 text-sm">
            {["Run the install command", "Import it like any local file", "Edit the markup, colours and timing"].map((step, index) => (
              <li className="flex items-center gap-3" key={step}>
                <span className="text-foreground grid size-6 place-items-center rounded-md border font-mono text-xs">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
        <div className="bg-card overflow-hidden rounded-2xl border shadow-[0_30px_80px_-40px_color-mix(in_oklab,var(--primary)_55%,transparent)]" ref={ref}>
          <div className="bg-muted/60 flex items-center gap-1.5 border-b px-4 py-3">
            {[0, 1, 2].map((dot) => (
              <span className="bg-foreground/15 size-2.5 rounded-full" key={dot} />
            ))}
            <span className="text-muted-foreground ml-3 font-mono text-xs">terminal</span>
          </div>
          <div className="min-h-[220px] overflow-x-auto p-5 font-mono text-[13px] leading-7">
            <p className="whitespace-nowrap">
              <span className="text-blue-500 select-none">$ </span>
              {command.slice(0, typed)}
              <span className="ml-0.5 inline-block h-4 w-[7px] translate-y-0.5 animate-pulse bg-blue-500" />
            </p>
            {LINES.slice(0, shown).map((line) => (
              <p className={line.dim ? "text-muted-foreground" : "text-emerald-600 dark:text-emerald-400"} key={line.text}>
                {line.text}
              </p>
            ))}
          </div>
        </div>
      </Frame>
    </section>
  );
};
