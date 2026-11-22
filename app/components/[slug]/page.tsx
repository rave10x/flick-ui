import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { CodeBlock } from "@/components/site/code-block";
import { CopyButton } from "@/components/site/copy-button";
import { demos } from "@/components/site/demos";
import { PreviewTabs } from "@/components/site/preview-tabs";
import {
  REGISTRY_URL,
  components,
  getComponent,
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
  return item ? { description: item.description, title: `${item.title} | Flick UI` } : {};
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
  const command = `npx shadcn@latest add ${REGISTRY_URL}/r/${slug}.json`;
  const { next, previous } = getNeighbours(slug);

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-6 py-12 lg:px-10">
      <header className="flex flex-col gap-3">
        <p className="text-muted-foreground text-sm font-medium">{item.category}</p>
        <h1 className="text-4xl font-bold tracking-tight">{item.title}</h1>
        <p className="text-muted-foreground max-w-xl text-lg text-pretty">
          {item.description}
        </p>
      </header>

      <PreviewTabs
        code={<CodeBlock code={source} />}
        preview={
          <div
            className={cn(
              "bg-card relative flex min-h-[22rem] items-center justify-center overflow-hidden rounded-2xl border [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_9%,transparent)_1px,transparent_1px)] [background-size:22px_22px]",
              !demo.bleed && "p-8"
            )}
          >
            {demo.node}
          </div>
        }
      />

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Installation</h2>
        <div className="bg-card flex items-center justify-between gap-2 rounded-xl border py-1.5 pr-1.5 pl-4">
          <code className="text-muted-foreground truncate font-mono text-sm">{command}</code>
          <CopyButton value={command} />
        </div>
        <p className="text-muted-foreground text-sm">
          Adds the file to your project.{" "}
          {item.dependencies.length === 0 ? (
            "It has no dependencies."
          ) : (
            <>
              It depends on{" "}
              {item.dependencies.map((dependency, index) => (
                <span key={dependency}>
                  {index > 0 && ", "}
                  <code className="font-mono text-foreground">{dependency}</code>
                </span>
              ))}
              , which shadcn installs for you.
            </>
          )}
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Usage</h2>
        <CodeBlock code={demo.usage} />
      </section>

      <nav className="flex justify-between gap-4 border-t pt-6" aria-label="Pagination">
        {previous ? (
          <Link
            className="text-muted-foreground hover:text-foreground flex items-center gap-2 text-sm font-medium transition-colors"
            href={`/components/${previous.slug}`}
          >
            <ArrowLeftIcon className="size-4" />
            {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            className="text-muted-foreground hover:text-foreground flex items-center gap-2 text-sm font-medium transition-colors"
            href={`/components/${next.slug}`}
          >
            {next.title}
            <ArrowRightIcon className="size-4" />
          </Link>
        )}
      </nav>
    </article>
  );
};

const ComponentPage = ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => (
  <Suspense
    fallback={
      <div className="mx-auto w-full max-w-3xl px-6 py-12 lg:px-10">
        <div className="bg-muted h-10 w-64 rounded-lg" />
        <div className="bg-muted mt-4 h-5 w-96 max-w-full rounded-lg" />
        <div className="bg-muted mt-10 h-[22rem] rounded-2xl" />
      </div>
    }
  >
    <ComponentContent params={params} />
  </Suspense>
);

export default ComponentPage;
