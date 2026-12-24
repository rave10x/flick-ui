import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { CSSProperties } from "react";

import { blockPreviews } from "@/components/site/block-previews";
import { CodeBlock } from "@/components/site/code-block";
import { CopyButton } from "@/components/site/copy-button";
import { PreviewTabs } from "@/components/site/preview-tabs";
import { buildSocialMetadata } from "@/lib/og/metadata";
import {
  blocks,
  components,
  getBlock,
  getInstallCommand,
} from "@/lib/registry";
import { getBlockSource } from "@/lib/source";

export const generateStaticParams = () =>
  blocks.map((block) => ({ slug: block.slug }));

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const block = getBlock(slug);
  return block
    ? buildSocialMetadata(
        `${block.title} | Flick UI`,
        block.description,
        `/blocks/${slug}`,
      )
    : {};
};

const BlockContent = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const block = getBlock(slug);
  const Preview = blockPreviews[slug];
  if (!block || !Preview) {
    notFound();
  }
  const source = await getBlockSource(slug);
  const command = getInstallCommand(slug);
  const used = block.components
    .map((item) => components.find((component) => component.slug === item))
    .filter((item) => item !== undefined);

  return (
    <article className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-3 py-8 sm:px-6 sm:py-12">
      <header className="flex flex-col gap-3">
        <Link
          className="text-muted-foreground hover:text-foreground w-fit text-sm font-medium transition-colors"
          href="/blocks"
        >
          Blocks
        </Link>
        <h1 className="text-4xl font-semibold tracking-[-0.055em] text-balance sm:text-5xl">
          {block.title}
        </h1>
        <p className="text-muted-foreground max-w-xl text-lg text-pretty">
          {block.description}
        </p>
      </header>

      <PreviewTabs
        code={<CodeBlock code={source} />}
        installCommand={command}
        preview={
          <div
            className={`preview-stage bg-background overflow-clip rounded-3xl border shadow-[0_8px_28px_-16px_#18293c30] ${["checkout-card", "commerce-account-otp", "commerce-cart-drawer", "thermal-receipt", "patch-steps"].includes(slug) ? "bg-muted/60 px-3 py-10" : ""}`}
            style={{ "--flick-sticky-top": "3.5rem" } as CSSProperties}
          >
            <Preview />
          </div>
        }
        title={block.title}
      />

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold tracking-tight">Installation</h2>
        <div className="bg-card flex items-center justify-between gap-2 rounded-xl border py-1.5 pr-1.5 pl-4">
          <code className="text-muted-foreground truncate font-mono text-sm">
            {command}
          </code>
          <CopyButton value={command} />
        </div>
      </section>

      {used.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-semibold tracking-tight">
            Components used
          </h2>
          <ul className="flex flex-wrap gap-2">
            {used.map((item) => (
              <li key={item.slug}>
                <Link
                  className="bg-card hover:bg-accent inline-flex rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors"
                  href={`/components/${item.slug}`}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
};

const BlockPage = ({ params }: { params: Promise<{ slug: string }> }) => (
  <Suspense
    fallback={
      <div className="mx-auto w-full max-w-6xl px-6 py-12">
        <div className="bg-muted h-10 w-72 rounded-lg" />
      </div>
    }
  >
    <BlockContent params={params} />
  </Suspense>
);

export default BlockPage;
