import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/site/home/reveal";
import { DashedRule, Frame, Select, SectionTitle } from "@/components/site/home/ui";
import { demos } from "@/components/site/demos";
import { components, groups } from "@/lib/registry";

const FEATURED = [
  "combination-lock",
  "tear-ticket",
  "scratch-card",
  "split-flap",
  "liquid-level",
  "ruler-picker",
];

const DOTS =
  "[background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_12%,transparent)_1px,transparent_1px)] [background-size:18px_18px]";

export const ComponentsShowcase = () => {
  const items = FEATURED.flatMap((slug) => {
    const meta = components.find((item) => item.slug === slug);
    const demo = demos[slug];
    return meta && demo ? [{ demo, meta }] : [];
  });
  return (
    <section>
      <DashedRule />
      <Frame>
        <SectionTitle
          badge="Components"
          count={`${components.length} in ${groups.length} categories`}
          text="Each one is a single file you can read in a minute. Hover, drag and press them right here."
          title={
            <>
              Animated <Select>components</Select> for React and Next.js
            </>
          }
        />
        <div className="px-6 pb-10 md:px-10">
          <div className="bg-border grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-3">
            {items.map(({ demo, meta }, index) => (
              <Reveal className="bg-background" delay={(index % 3) * 0.07} key={meta.slug}>
                <article className="group hover:bg-muted/40 flex h-full min-w-0 flex-col gap-4 p-4 transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-inset">
                  <div className={`bg-muted/50 relative grid h-64 place-items-center overflow-hidden rounded-xl border ${DOTS}`}>
                    <div className="flex size-full min-w-0 items-center justify-center overflow-hidden p-4">{demo.node}</div>
                  </div>
                  <div className="relative flex flex-1 flex-col gap-1.5 px-1 pb-1">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-semibold tracking-tight">
                        <Link className="outline-none after:absolute after:inset-0" href={`/components/${meta.slug}`}>
                          {meta.title}
                        </Link>
                      </h3>
                      <ArrowUpRightIcon className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="text-muted-foreground text-sm text-pretty">{meta.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="flex justify-center px-6 pb-20 md:px-10">
          <Link
            className="bg-foreground text-background inline-flex h-11 items-center gap-2 rounded-md px-5 text-sm font-medium transition-opacity hover:opacity-85"
            href="/components/blur-text"
          >
            Browse all {components.length} components
            <ArrowRightIcon className="size-4" />
          </Link>
        </Reveal>
      </Frame>
    </section>
  );
};
