import Link from "next/link";

import { PageHeader } from "@/components/site/page-header";
import { buildSocialMetadata } from "@/lib/og/metadata";
import {
  ISO_ILLUSTRATIONS,
  ISO_SETS,
  IsoIllustration,
} from "@/registry/flick/iso-illustrations";

export const metadata = buildSocialMetadata(
  "Illustrations | Flick UI",
  "Animated isometric SVG illustrations for empty states, product pages, and status screens."
);

const IllustrationsPage = () => (
  <main className="flex-1">
    <PageHeader
      count={`${ISO_ILLUSTRATIONS.length} scenes`}
      description="Animated 30-degree isometric SVG illustrations grouped by set. Lightweight, theme-aware, and reduced-motion safe."
      eyebrow="Illustrations"
      title="Isometric scenes, grouped by set"
    >
      <nav aria-label="Illustration sets" className="flex flex-wrap justify-center gap-2 pt-2">
        {ISO_SETS.map((set) => {
          const count = ISO_ILLUSTRATIONS.filter((i) => i.set === set.id).length;
          return (
            <a
              className="bg-background hover:bg-accent rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors"
              href={`#${set.id}`}
              key={set.id}
            >
              {set.label}
              <span className="text-muted-foreground ml-1.5 font-mono text-xs">{count}</span>
            </a>
          );
        })}
        <Link
          className="bg-blue-600/15 text-blue-400 hover:bg-blue-600/25 rounded-full border border-blue-500/30 px-3.5 py-1.5 font-mono text-xs font-medium transition-colors"
          href="/components/iso-illustrations"
        >
          Install component →
        </Link>
      </nav>
    </PageHeader>

    <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-16 px-4 py-14 sm:px-6">
      {ISO_SETS.map((set) => {
        const items = ISO_ILLUSTRATIONS.filter((item) => item.set === set.id);
        return (
          <section className="scroll-mt-24" id={set.id} key={set.id}>
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b pb-3">
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.03em]">{set.label}</h2>
                <p className="text-muted-foreground mt-1 text-sm">{set.description}</p>
              </div>
              <span className="text-muted-foreground font-mono text-xs">
                {items.length} illustrations
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <div
                  className="bg-card group flex flex-col justify-between rounded-2xl border p-5 transition-colors hover:border-blue-500/40"
                  key={item.name}
                >
                  <div className="bg-muted/35 flex h-48 items-center justify-center rounded-xl border">
                    <IsoIllustration name={item.name} />
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold tracking-tight">{item.title}</h3>
                      <span className="text-muted-foreground font-mono text-[10px] uppercase">
                        {item.set}
                      </span>
                    </div>
                    <p className="text-muted-foreground mt-1 text-xs">{item.caption}</p>
                    <pre className="bg-muted/60 text-muted-foreground mt-3 overflow-x-auto rounded-lg border px-2.5 py-1.5 font-mono text-[11px]">
                      {`<IsoIllustration name="${item.name}" />`}
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  </main>
);

export default IllustrationsPage;
