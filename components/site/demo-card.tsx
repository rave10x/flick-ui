import { CopyButton } from "@/registry/flick/copy-button";

export const DemoCard = ({
  slug,
  title,
  description,
  children,
}: {
  slug: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) => {
  const command = `npx shadcn@latest add http://localhost:3001/r/${slug}.json`;
  return (
    <section className="bg-card flex flex-col overflow-hidden rounded-3xl border">
      <div className="flex min-h-48 items-center justify-center p-8">
        {children}
      </div>
      <div className="border-t p-5">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="text-muted-foreground mt-1 text-sm">{description}</p>
        <div className="bg-muted mt-4 flex items-center justify-between gap-2 rounded-xl py-1 pr-1 pl-3">
          <code className="text-muted-foreground truncate font-mono text-xs">
            {command}
          </code>
          <CopyButton value={command} />
        </div>
      </div>
    </section>
  );
};
