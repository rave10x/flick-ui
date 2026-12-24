import { CopyButton } from "@/components/site/copy-button";
import { Frame, SectionRule } from "@/components/site/home/ui";

const OUTPUT_LINES = [
  { dim: false, text: "✔ Checking registry." },
  { dim: false, text: "✔ Installing dependencies." },
  { dim: false, text: "✔ Created 1 file:" },
  { dim: true, text: "  - components/ui/flik-stack.tsx" },
];

export const Terminal = ({ command }: { command: string }) => (
  <section>
    <SectionRule />
    <Frame className="grid items-center gap-12 px-6 py-24 md:px-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="flex flex-col items-start gap-4">
        <h2 className="text-3xl leading-[1.1] font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
          Copy, paste, and own it
        </h2>
        <p className="text-muted-foreground max-w-md text-[17px] leading-relaxed text-pretty">
          Components are copied directly into your repository, with no wrapper package to maintain.
          Run one command, import the file, and customize the markup, styles, and timing.
        </p>
      </div>
      <div className="bg-card overflow-hidden rounded-2xl border shadow-sm">
        <div className="bg-muted/50 flex items-center justify-between border-b px-4 py-2.5">
          <span className="text-muted-foreground font-mono text-xs">CLI</span>
          <CopyButton className="size-7" value={command} />
        </div>
        <div className="overflow-x-auto p-5 font-mono text-[13px] leading-7">
          <p className="whitespace-nowrap">
            <span className="text-muted-foreground mr-2 select-none">$</span>
            <span>{command}</span>
          </p>
          <div className="mt-2 space-y-0.5">
            {OUTPUT_LINES.map((line) => (
              <p
                className={
                  line.dim ? "text-muted-foreground" : "text-emerald-600 dark:text-emerald-400"
                }
                key={line.text}
              >
                {line.text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  </section>
);
