import Link from "next/link";

import { blockPreviews } from "@/components/site/block-previews";
import { blocks } from "@/lib/registry";

export const metadata = {
  description: "Ready-made page sections built from Flick UI components.",
  title: "Blocks | Flick UI",
};

const GROUPS = ["Anime", "Creative", "Editorial", "Cinematic", "Sections"];

const BlocksPage = () => (
  <main className="mx-auto w-full max-w-[90rem] flex-1 px-6 py-14">
    <header className="mb-10 flex max-w-2xl flex-col gap-3">
      <h1 className="text-4xl font-bold tracking-tight">Blocks</h1>
      <p className="text-muted-foreground text-lg text-pretty">
        Complete page sections built from Flick components. Install one and it brings every component it needs.
      </p>
    </header>
    <div className="flex flex-col gap-14">
      {GROUPS.map((group) => (
        <section key={group}>
          <h2 className="mb-5 text-xl font-semibold tracking-tight">{group}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {blocks
              .filter((block) => block.group === group)
              .map((block) => {
                const Preview = blockPreviews[block.slug];
                return (
                  <article
                    className="bg-card group relative flex flex-col overflow-hidden rounded-2xl border transition-shadow focus-within:ring-2 focus-within:ring-blue-500 hover:shadow-lg"
                    key={block.slug}
                  >
                    <div className="bg-background relative h-80 overflow-hidden border-b">
                      {block.live ? (
                        <div className="pointer-events-none absolute top-0 left-0 w-[250%] origin-top-left scale-[0.4]" inert>
                          <Preview />
                        </div>
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img alt="" className="size-full object-cover object-top" loading="lazy" src={`/blocks/${block.slug}.jpg`} />
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold">
                        <Link className="outline-none after:absolute after:inset-0" href={`/blocks/${block.slug}`}>
                          {block.title}
                        </Link>
                      </h3>
                      <p className="text-muted-foreground mt-1 text-sm">{block.description}</p>
                    </div>
                  </article>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  </main>
);

export default BlocksPage;
