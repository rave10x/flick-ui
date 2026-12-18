import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { CodeBlock } from "@/components/site/code-block";
import { DocsInstall } from "@/components/site/docs-install";
import { DocsRail } from "@/components/site/docs-rail";
import { demos } from "@/components/site/demos";
import { PreviewTabs } from "@/components/site/preview-tabs";
import { buildSocialMetadata } from "@/lib/og/metadata";
import {
  components,
  getComponent,
  getInstallCommand,
  getInstallTarget,
  getNeighbours,
} from "@/lib/registry";
import { getSource } from "@/lib/source";
import { cn } from "@/lib/utils";

export const generateStaticParams = () =>
  components.map((item) => ({ slug: item.slug }));

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const item = getComponent(slug);
  return item
    ? buildSocialMetadata(`${item.title} | Flick UI`, item.description)
    : {};
};

const ComponentContent = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const item = getComponent(slug);
  const demo = demos[slug];
  if (!item || !demo) {
    notFound();
  }

  const source = await getSource(slug);
  const target = getInstallTarget(slug);
  const command = getInstallCommand(slug);
  const { next, previous } = getNeighbours(slug);
  const promptText = `Install ${item.title} from Flick UI:\n${command}\n\nUsage:\n${demo.usage}`;
  const toc = [
    { href: "#overview", label: "Overview" },
    { href: "#installation", label: "Installation" },
    { href: "#usage", label: "Usage" },
    ...(demo.sections
      ? [
          ...(slug === "flik-shutter" ||
          slug === "container-scroll" ||
          slug === "flik-cards" ||
          slug === "fluid-notch" ||
          slug === "flik-404"
            ? [{ href: "#how-to-use", label: "How & where to use" }]
            : []),
          { href: "#examples", label: "Examples" },
          { href: "#playground", label: "Playground" },
          { href: "#props", label: "Props" },
        ]
      : []),
  ];

  return (
    <div className="flex w-full items-start gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 xl:gap-10">
      <article className="flex min-w-0 flex-1 flex-col gap-10 sm:gap-12">
        <header className="flex scroll-mt-24 flex-col gap-3" id="overview">
          <div className="text-muted-foreground flex items-center gap-2 font-mono text-xs">
            <Link className="hover:text-foreground transition-colors" href="/components/slide-to-confirm">
              Components
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-foreground font-medium">{item.category}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{item.title}</h1>
          <p className="text-muted-foreground max-w-2xl text-base leading-relaxed text-pretty sm:text-lg">
            {item.description}
          </p>
        </header>

        <PreviewTabs
          code={<CodeBlock code={source} />}
          installCommand={command}
          preview={
            <div
              className={cn(
                "preview-stage bg-card relative flex min-h-[22rem] items-center justify-center overflow-hidden rounded-2xl border shadow-xs [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_8%,transparent)_1px,transparent_1px)] [background-size:22px_22px] sm:min-h-[26rem]",
                !demo.bleed && "p-4 @sm:p-8"
              )}
            >
              {demo.node}
            </div>
          }
          promptText={promptText}
          title={item.title}
        />

        <section className="flex scroll-mt-24 flex-col gap-3.5" id="installation">
          <h2 className="text-xl font-semibold tracking-tight">Installation</h2>
          <DocsInstall target={target} />
          <p className="text-muted-foreground text-sm">
            Adds the file directly to your project.{" "}
            {item.dependencies.length === 0 ? (
              "It has no dependencies."
            ) : (
              <>
                Depends on{" "}
                {item.dependencies.map((dependency, index) => (
                  <span key={dependency}>
                    {index > 0 && ", "}
                    <code className="bg-muted/70 text-foreground rounded-md border px-1.5 py-0.5 font-mono text-xs">
                      {dependency}
                    </code>
                  </span>
                ))}
                , installed automatically by shadcn.
              </>
            )}
          </p>
        </section>

        <section className="flex scroll-mt-24 flex-col gap-3.5" id="usage">
          <h2 className="text-xl font-semibold tracking-tight">Usage</h2>
          <CodeBlock code={demo.usage} />
        </section>

        {demo.sections}

        <nav className="grid gap-3 border-t pt-8 sm:grid-cols-2" aria-label="Pagination">
          {previous ? (
            <Link
              className="bg-card hover:bg-accent group flex items-center gap-3 rounded-2xl border p-4 transition-colors"
              href={`/components/${previous.slug}`}
            >
              <ArrowLeftIcon className="text-muted-foreground group-hover:text-foreground size-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />
              <div className="min-w-0">
                <p className="text-muted-foreground font-mono text-[11px] uppercase">Previous</p>
                <p className="truncate text-sm font-semibold">{previous.title}</p>
              </div>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {next && (
            <Link
              className="bg-card hover:bg-accent group flex items-center justify-end gap-3 rounded-2xl border p-4 text-right transition-colors"
              href={`/components/${next.slug}`}
            >
              <div className="min-w-0">
                <p className="text-muted-foreground font-mono text-[11px] uppercase">Next</p>
                <p className="truncate text-sm font-semibold">{next.title}</p>
              </div>
              <ArrowRightIcon className="text-muted-foreground group-hover:text-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </nav>
      </article>

      <DocsRail
        command={command}
        dependencies={item.dependencies}
        toc={toc}
      />
    </div>
  );
};

const ComponentPage = ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => (
  <Suspense
    fallback={
      <div className="w-full px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="bg-muted h-10 w-64 rounded-lg" />
        <div className="bg-muted mt-4 h-5 w-96 max-w-full rounded-lg" />
        <div className="bg-muted mt-10 h-[26rem] rounded-2xl" />
      </div>
    }
  >
    <ComponentContent params={params} />
  </Suspense>
);

export default ComponentPage;
