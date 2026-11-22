import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/site/home/reveal";
import { DashedRule, Frame, Select, SectionTitle } from "@/components/site/home/ui";
import { demos } from "@/components/site/demos";
import { components, groups } from "@/lib/registry";

const FEATURED = ["glare-hover", "star-border", "split-flap", "liquid-level", "rubber-slider", "elastic-tabs"];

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
        <div className="grid gap-5 px-6 pb-8 sm:grid-cols-2 md:px-10 lg:grid-cols-3">
          {items.map(({ demo, meta }, index) => (
            <Reveal delay={(index % 3) * 0.07} key={meta.slug}>
              <article className="bg-card group hover:border-blue-500/50 flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_color-mix(in_oklab,var(--primary)_60%,transparent)]">
                <div className={`bg-muted/50 relative grid h-72 place-items-center overflow-hidden rounded-2xl border ${DOTS}`}>
                  <div className="flex size-full min-w-0 items-center justify-center overflow-hidden p-4">{demo.node}</div>
                </div>
                <div className="flex flex-1 flex-col gap-1.5 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight">{meta.title}</h3>
                    <Link
                      aria-label={`Open ${meta.title}`}
                      className="text-muted-foreground hover:text-foreground grid size-8 place-items-center rounded-full border transition-all group-hover:border-blue-500 group-hover:bg-blue-600 group-hover:text-white"
                      href={`/components/${meta.slug}`}
                    >
                      <ArrowRightIcon className="size-4" />
                    </Link>
                  </div>
                  <p className="text-muted-foreground text-sm text-pretty">{meta.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="flex justify-center px-6 pb-20 md:px-10">
          <Link
            className="bg-foreground text-background inline-flex h-12 items-center gap-2 rounded-xl px-6 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:opacity-90"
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
