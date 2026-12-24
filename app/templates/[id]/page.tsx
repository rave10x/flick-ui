import { CheckIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { InstallCommand } from "@/components/site/home/install-command";
import { Mark } from "@/components/site/home/reveal";
import { TemplateViewer } from "@/components/site/template-viewer";
import { buildSocialMetadata } from "@/lib/og/metadata";
import { getInstallTarget } from "@/lib/registry";
import { getTemplate, templates } from "@/lib/templates";
import templateMeta from "@/registry/templates/meta.json";

export const generateStaticParams = () => templates.map((template) => ({ id: template.id }));

export const generateMetadata = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const template = getTemplate(id);
  return template
    ? buildSocialMetadata(`${template.name} template | Flick UI`, template.description, `/templates/${id}`)
    : {};
};

const Content = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const template = getTemplate(id);
  if (!template) {
    notFound();
  }
  const meta = templateMeta.find((item) => item.slug === template.slug);
  const files = meta?.files.map((file) => file.target) ?? [];
  const others = templates.filter((item) => item.id !== template.id);

  return (
    <main className="flex-1">
      <TemplateViewer name={template.name} url={template.previewUrl} />

      <section className="mx-auto grid w-full max-w-[90rem] gap-12 px-6 py-16 lg:grid-cols-[1fr_1fr]">
        <div className="flex min-w-0 flex-col gap-5">
          <Link className="text-muted-foreground hover:text-foreground w-fit text-sm font-medium transition-colors" href="/templates">
            ← All templates
          </Link>
          <span className="w-fit rounded-md bg-blue-600/10 px-2 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">{template.kind}</span>
          <h1 className="text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl">
            {template.name} <Mark>template</Mark>
          </h1>
          <p className="text-muted-foreground max-w-lg text-lg text-pretty">{template.description}</p>
          <ul className="flex flex-wrap gap-2">
            {template.tags.map((tag) => (
              <li className="bg-card rounded-md border px-2.5 py-1 text-xs" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-2 max-w-xl">
            <InstallCommand target={getInstallTarget(template.slug)} />
          </div>
          <p className="text-muted-foreground text-xs">
            Replaces <code className="font-mono">app/page.tsx</code> and <code className="font-mono">app/layout.tsx</code>. {template.mode}.
          </p>
        </div>

        <div className="bg-card min-w-0 rounded-2xl border p-7">
          <h2 className="font-semibold tracking-tight">Files this template adds</h2>
          <ul className="mt-4 grid gap-2 font-mono text-[13px] sm:grid-cols-2">
            {files.map((file) => (
              <li className="text-muted-foreground flex min-w-0 items-center gap-2" key={file}>
                <CheckIcon className="size-3.5 shrink-0 text-emerald-500" />
                <span className="min-w-0 truncate">{file}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[90rem] px-6 pb-24">
        <h2 className="mb-6 text-xl font-semibold tracking-tight">More templates</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {others.map((item) => (
            <Link
              className="group bg-card overflow-hidden rounded-2xl border transition-all hover:-translate-y-1 hover:border-blue-500/50"
              href={`/templates/${item.id}`}
              key={item.id}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="aspect-[16/8] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" height={655} loading="lazy" src={item.panes[0]} width={1176} />
              <div className="flex items-center justify-between p-5">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-muted-foreground text-sm">{item.subtitle}</p>
                </div>
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Live preview →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

const TemplatePage = ({ params }: { params: Promise<{ id: string }> }) => (
  <Suspense fallback={<main className="flex-1" />}>
    <Content params={params} />
  </Suspense>
);

export default TemplatePage;
