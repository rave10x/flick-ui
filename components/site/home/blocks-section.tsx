import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

import { blockPreviews } from "@/components/site/block-previews";
import { Reveal } from "@/components/site/home/reveal";
import { DashedRule, Frame, Select, SectionTitle } from "@/components/site/home/ui";
import { blocks } from "@/lib/registry";

const FEATURED = [
  "instant-camera-mockup",
  "cassette-mockup",
  "vinyl-sleeve-mockup",
  "torn-paper-reveal",
  "string-board",
  "paper-plane-toss",
];

export const BlocksSection = () => {
  const featured = FEATURED.flatMap((slug) => blocks.filter((block) => block.slug === slug));
  return (
    <section>
      <DashedRule />
      <Frame>
        <SectionTitle
          badge="Blocks"
          count={`${blocks.length} blocks`}
          text="An instant camera that prints, a cassette deck with real keys, cork-board strings and a paper plane with physics."
          title={
            <>
              Tactile <Select>blocks</Select> you won&apos;t find everywhere else
            </>
          }
        />
        <div className="px-6 pb-10 md:px-10">
          <div className="bg-border grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((block, index) => {
              const Preview = blockPreviews[block.slug];
              return (
                <Reveal className="bg-background" delay={(index % 3) * 0.06} key={block.slug}>
                  <article className="group hover:bg-muted/40 relative flex h-full flex-col gap-4 p-4 transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-inset">
                    <div className="bg-muted relative h-56 overflow-hidden rounded-xl border">
                      {block.live ? (
                        <div
                          className="pointer-events-none absolute top-0 left-0 w-[300%] origin-top-left scale-[0.34] transition-transform duration-500 ease-out group-hover:scale-[0.355]"
                          inert
                        >
                          <Preview />
                        </div>
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img alt="" className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]" loading="lazy" src={`/blocks/${block.slug}.jpg`} />
                      )}
                      <span className="bg-background/90 text-muted-foreground absolute top-2.5 left-2.5 rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-wide backdrop-blur">
                        {block.group}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col gap-1.5 px-1 pb-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-semibold tracking-tight">
                          <Link className="outline-none after:absolute after:inset-0" href={`/blocks/${block.slug}`}>
                            {block.title}
                          </Link>
                        </h3>
                        <ArrowUpRightIcon className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <p className="text-muted-foreground text-sm text-pretty">{block.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
        <Reveal className="flex justify-center px-6 pb-20 md:px-10">
          <Link
            className="bg-foreground text-background inline-flex h-11 items-center gap-2 rounded-md px-5 text-sm font-medium transition-opacity hover:opacity-85"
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
