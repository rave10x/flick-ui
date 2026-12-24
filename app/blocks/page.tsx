import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

import Image from "next/image";
import { Reveal } from "@/components/site/home/reveal";
import { PageHeader } from "@/components/site/page-header";
import { buildSocialMetadata } from "@/lib/og/metadata";
import { blockGroups, blocks } from "@/lib/registry";

export const metadata = buildSocialMetadata(
  "Blocks | Flick UI",
  "Ready-made page sections built from Flick UI components.",
  "/blocks",
);

const BlocksPage = () => (
  <main className="flex-1">
    <PageHeader
      count={`${blocks.length} blocks`}
      description="Explore working storefronts, motion studies and device mockups. Open a block to try it and copy the code."
      eyebrow="Blocks"
      title="Interactive blocks"
    >
      <nav
        aria-label="Block categories"
        className="flex flex-wrap justify-center gap-2 pt-2"
      >
        {blockGroups.map((group) => (
          <a
            className="bg-background hover:bg-accent rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors"
            href={`#${group.name.toLowerCase()}`}
            key={group.name}
          >
            {group.name}
            <span className="text-muted-foreground ml-1.5 font-mono text-xs">
              {group.items.length}
            </span>
          </a>
        ))}
      </nav>
    </PageHeader>

    <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-16 px-4 py-14 sm:px-6">
      {blockGroups.map(({ items, name: group }) => (
        <section className="scroll-mt-24" id={group.toLowerCase()} key={group}>
          <div className="mb-5 flex items-baseline justify-between border-b pb-3">
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">
              {group}
            </h2>
            <span className="text-muted-foreground font-mono text-xs">
              {items.length} blocks
            </span>
          </div>
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
            {items.map((block, index) => {
              return (
                <Reveal
                  className="bg-background"
                  delay={(index % 2) * 0.05}
                  key={block.slug}
                >
                  <article className="group relative flex h-full flex-col gap-4 rounded-2xl focus-within:ring-2 focus-within:ring-ring focus-within:ring-inset">
                    <div className="bg-muted/60 relative aspect-[1.6] overflow-hidden rounded-2xl border shadow-sm transition-shadow group-hover:shadow-md">
                      <Image
                        alt=""
                        fill
                        unoptimized
                        sizes="(min-width: 1280px) 510px, (min-width: 768px) 45vw, 95vw"
                        className="object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.035]"
                        src={`/blocks/${block.slug}.jpg`}
                      />
                    </div>
                    <div className="flex items-start justify-between gap-4 px-1 pb-1">
                      <div>
                        <h3 className="text-lg font-semibold tracking-[-0.035em]">
                          <Link
                            className="outline-none after:absolute after:inset-0"
                            href={`/blocks/${block.slug}`}
                          >
                            {block.title}
                          </Link>
                        </h3>
                        <p className="text-muted-foreground mt-1 text-sm text-pretty">
                          {block.description}
                        </p>
                      </div>
                      <ArrowUpRightIcon className="bg-muted text-foreground mt-1 size-9 rounded-full p-2.5 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  </main>
);

export default BlocksPage;
