import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

import { blockPreviews } from "@/components/site/block-previews";
import { Reveal } from "@/components/site/home/reveal";
import { PageHeader } from "@/components/site/page-header";
import { blocks } from "@/lib/registry";

export const metadata = {
  description: "Ready-made page sections built from Flick UI components.",
  title: "Blocks | Flick UI",
};

const GROUPS = ["Objects", "Mockups", "Motion", "Anime", "Creative", "Editorial", "Cinematic", "Sections"];

const BlocksPage = () => (
  <main className="flex-1">
    <PageHeader
      count={`${blocks.length} blocks`}
      description="Complete page sections built from Flick components. Install one and it brings every component it needs."
      eyebrow="Blocks"
      title="Sections you can ship today"
    >
      <nav aria-label="Block categories" className="flex flex-wrap justify-center gap-2 pt-2">
        {GROUPS.map((group) => (
          <a
            className="bg-background hover:bg-accent rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors"
            href={`#${group.toLowerCase()}`}
            key={group}
          >
            {group}
            <span className="text-muted-foreground ml-1.5 font-mono text-xs">
              {blocks.filter((block) => block.group === group).length}
            </span>
          </a>
        ))}
      </nav>
    </PageHeader>

    <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-16 px-4 py-14 sm:px-6">
      {GROUPS.map((group) => {
        const items = blocks.filter((block) => block.group === group);
        if (items.length === 0) {
          return null;
        }
        return (
          <section className="scroll-mt-24" id={group.toLowerCase()} key={group}>
            <div className="mb-5 flex items-baseline justify-between border-b pb-3">
              <h2 className="text-2xl font-semibold tracking-[-0.03em]">{group}</h2>
              <span className="text-muted-foreground font-mono text-xs">{items.length} blocks</span>
            </div>
            <div className="bg-border grid gap-px overflow-hidden rounded-2xl border md:grid-cols-2">
              {items.map((block, index) => {
                const Preview = blockPreviews[block.slug];
                return (
                  <Reveal className="bg-background" delay={(index % 2) * 0.05} key={block.slug}>
                    <article className="group relative flex h-full flex-col gap-4 p-4 focus-within:ring-2 focus-within:ring-ring focus-within:ring-inset">
                      <div className="bg-muted relative h-72 overflow-hidden rounded-xl border">
                        {block.live ? (
                          <div
                            className="pointer-events-none absolute top-0 left-0 w-[250%] origin-top-left scale-[0.4] transition-transform duration-500 ease-out group-hover:scale-[0.41]"
                            inert
                          >
                            <Preview />
                          </div>
                        ) : (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            alt=""
                            className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            loading="lazy"
                            src={`/blocks/${block.slug}.jpg`}
                          />
                        )}
                      </div>
                      <div className="flex items-start justify-between gap-4 px-1 pb-1">
                        <div>
                          <h3 className="font-semibold tracking-tight">
                            <Link className="outline-none after:absolute after:inset-0" href={`/blocks/${block.slug}`}>
                              {block.title}
                            </Link>
                          </h3>
                          <p className="text-muted-foreground mt-1 text-sm text-pretty">{block.description}</p>
                        </div>
                        <ArrowUpRightIcon className="text-muted-foreground mt-1 size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </article>
                  </Reveal>
                );
              })}
              {items.length % 2 === 1 && <div aria-hidden className="bg-background hidden md:block" />}
            </div>
          </section>
        );
      })}
    </div>
  </main>
);

export default BlocksPage;
