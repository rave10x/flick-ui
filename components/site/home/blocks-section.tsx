import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/site/home/reveal";
import { DashedRule, Frame, Select, SectionTitle } from "@/components/site/home/ui";
import { blocks } from "@/lib/registry";

const FEATURED = ["hero-island", "pricing-peel", "ops-dashboard", "event-booking", "faq-fold", "checkout-card"];

export const BlocksSection = () => {
  const featured = FEATURED.flatMap((slug) => blocks.filter((block) => block.slug === slug));
  return (
    <section>
      <DashedRule />
      <Frame>
        <SectionTitle
          badge="Blocks"
          count={`${blocks.length} blocks`}
          text="Whole page sections built from the components above: heroes, pricing, dashboards, checkout and more."
          title={
            <>
              Page <Select>blocks</Select> for the parts every site needs
            </>
          }
        />
        <div className="grid gap-5 px-6 pb-8 sm:grid-cols-2 md:px-10 lg:grid-cols-3">
          {featured.map((block, index) => (
            <Reveal delay={(index % 3) * 0.06} key={block.slug}>
              <Link
                className="group bg-card relative flex h-full flex-col gap-3 overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50"
                href={`/blocks/${block.slug}`}
              >
                <div aria-hidden className="absolute -top-16 -right-16 size-40 rounded-full bg-blue-500/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <span className="text-muted-foreground relative font-mono text-xs tracking-[0.14em] uppercase">{block.group}</span>
                <h3 className="relative text-lg font-semibold tracking-tight">{block.title}</h3>
                <p className="text-muted-foreground relative text-sm text-pretty">{block.description}</p>
                <span className="relative mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-blue-600 dark:text-blue-400">
                  View block
                  <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="flex justify-center px-6 pb-20 md:px-10">
          <Link
            className="bg-card hover:bg-accent inline-flex h-12 items-center gap-2 rounded-xl border px-6 text-sm font-semibold transition-colors"
            href="/blocks"
          >
            Browse all {blocks.length} blocks
            <ArrowRightIcon className="size-4" />
          </Link>
        </Reveal>
      </Frame>
    </section>
  );
};
