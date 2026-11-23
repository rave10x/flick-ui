"use client";

import { CheckIcon, CopyIcon, EyeIcon } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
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
      className="bg-background hover:bg-accent inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors"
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
      {done ? "Copied" : <><span className="max-sm:hidden">Copy install command</span><span className="sm:hidden">Copy command</span></>}
    </button>
  );
};

/** Each card sticks a little lower than the last, so on phones they pile up like a deck. */
const STICK = ["max-md:top-[4.5rem]", "max-md:top-[5.25rem]", "max-md:top-[6rem]", "max-md:top-[6.75rem]", "max-md:top-[7.5rem]"];

const useIsMobile = () => {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return mobile;
};

const Row = ({
  index,
  mobile,
  progress,
  row,
  total,
}: {
  index: number;
  mobile: boolean;
  progress: MotionValue<number>;
  row: TemplateRow;
  total: number;
}) => {
  // Once the next card starts covering this one, it sinks back and dims slightly.
  const start = (index + 0.4) / total;
  const end = Math.min(1, (index + 1.4) / total);
  const scale = useTransform(progress, [start, end], [1, 0.94]);
  const dim = useTransform(progress, [start, end], ["brightness(1)", "brightness(0.9)"]);
  const last = index === total - 1;
  return (
  <Reveal className={`max-md:sticky ${STICK[index % STICK.length]}`}>
    <motion.article
      className="bg-background group/row origin-top overflow-hidden rounded-2xl border shadow-[0_40px_80px_-56px_rgb(15_23_42/0.4)]"
      style={mobile && !last ? { filter: dim, scale } : undefined}
    >
      <div className="flex flex-col gap-4 p-5 sm:gap-6 sm:p-7 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <h3 className="text-2xl font-semibold tracking-[-0.03em]">{row.name}</h3>
            <span className="text-muted-foreground rounded-full border px-2.5 py-0.5 font-mono text-[11px]">{row.kind}</span>
          </div>
          <p className="text-muted-foreground mt-3 text-[15px] leading-relaxed text-pretty max-md:line-clamp-3">{row.description}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5 max-md:hidden">
            {row.tags.map((tag) => (
              <li className="text-muted-foreground rounded-md border px-2 py-0.5 font-mono text-[11px]" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex shrink-0 gap-2.5">
          <Link
            className="bg-foreground text-background inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium transition-opacity hover:opacity-85"
            href={`/templates/${row.id}`}
          >
            <EyeIcon className="size-4" />
            Live preview
          </Link>
          <CopyCommand command={row.command} />
        </div>
      </div>
      <Link
        className="bg-muted/50 relative block border-t px-4 pt-4 sm:px-7 sm:pt-6"
        href={`/templates/${row.id}`}
      >
        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {row.panes.map((pane, index) => (
            <div
              className={`bg-background relative aspect-[1.85/1] overflow-hidden rounded-t-xl border border-b-0 shadow-[0_20px_40px_-28px_rgb(15_23_42/0.45)] ${index > 0 ? "max-sm:hidden" : ""}`}
              key={pane}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={`${row.name} preview ${index + 1}`}
                className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover/row:scale-[1.04]"
                height={655}
                loading="lazy"
                src={pane}
                width={1176}
              />
            </div>
          ))}
        </div>
      </Link>
    </motion.article>
  </Reveal>
  );
};

const TemplateList = ({ rows }: { rows: TemplateRow[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const mobile = useIsMobile();
  const { scrollYProgress } = useScroll({ offset: ["start start", "end end"], target: ref });
  return (
    <div className="flex flex-col gap-6 px-4 pb-20 sm:px-8 md:px-10" ref={ref}>
      {rows.map((row, index) => (
        <Row index={index} key={row.id} mobile={mobile} progress={scrollYProgress} row={row} total={rows.length} />
      ))}
    </div>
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
      <TemplateList rows={rows} />
    </Frame>
  </section>
);
