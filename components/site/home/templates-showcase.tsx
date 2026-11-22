"use client";

import { CheckIcon, CopyIcon, EyeIcon } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/site/home/reveal";
import { DashedRule, Frame, SectionTitle, Select } from "@/components/site/home/ui";

export interface TemplateRow {
  command: string;
  description: string;
  id: string;
  kind: string;
  name: string;
  panes: string[];
  tags: string[];
}

const CopyCommand = ({ command }: { command: string }) => {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) {
      return;
    }
    const timer = setTimeout(() => setDone(false), 1800);
    return () => clearTimeout(timer);
  }, [done]);
  return (
    <button
      className="bg-card hover:bg-accent inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(command);
          setDone(true);
        } catch {
          setDone(false);
        }
      }}
      type="button"
    >
      {done ? <CheckIcon className="size-4 text-emerald-500" /> : <CopyIcon className="size-4" />}
      {done ? "Copied" : "Copy install command"}
    </button>
  );
};

const Row = ({ row }: { row: TemplateRow }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ offset: ["start end", "end start"], target: ref });
  const up = useTransform(scrollYProgress, [0, 1], [34, -34]);
  const down = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const shifts = [up, down, up];

  return (
    <Reveal>
      <div className="bg-card/60 rounded-3xl border p-3 backdrop-blur sm:p-5" ref={ref}>
        <div className="flex flex-wrap items-start justify-between gap-5 px-2 pt-2 pb-5 sm:px-3">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-bold tracking-tight">{row.name}</h3>
              <span className="rounded-md bg-blue-600/10 px-2 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">{row.kind}</span>
            </div>
            <p className="text-muted-foreground mt-2 text-sm text-pretty">{row.description}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {row.tags.map((tag) => (
                <li className="rounded-md border px-2 py-0.5 text-xs" key={tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_8px_20px_-8px_rgb(37_99_235/0.6)] transition-all hover:-translate-y-0.5 hover:bg-blue-500"
              href={`/templates/${row.id}`}
            >
              <EyeIcon className="size-4" />
              Live preview
            </Link>
            <CopyCommand command={row.command} />
          </div>
        </div>
        <Link className="grid gap-3 sm:grid-cols-3" href={`/templates/${row.id}`}>
          {row.panes.map((pane, index) => (
            <motion.div
              className="group bg-muted relative aspect-[1.85/1] overflow-hidden rounded-2xl border"
              key={pane}
              style={{ y: shifts[index] }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={`${row.name} preview ${index + 1}`}
                className="size-full scale-[1.02] object-cover object-top transition-transform duration-700 group-hover:scale-[1.08]"
                height={655}
                loading="lazy"
                src={pane}
                width={1176}
              />
              <div className="from-background/30 absolute inset-0 bg-gradient-to-t to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.div>
          ))}
        </Link>
      </div>
    </Reveal>
  );
};

export const TemplatesShowcase = ({ rows }: { rows: TemplateRow[] }) => (
  <section>
    <DashedRule />
    <Frame>
      <SectionTitle
        badge="Templates"
        count={`${rows.length} templates`}
        text="Complete pages with real copy, light and dark mode and micro-interactions. Open the live preview, then install it in one command."
        title={
          <>
            Next.js <Select>website templates</Select>
          </>
        }
      />
      <div className="flex flex-col gap-8 px-4 pb-20 sm:px-8 md:px-10">
        {rows.map((row) => (
          <Row key={row.id} row={row} />
        ))}
      </div>
    </Frame>
  </section>
);
