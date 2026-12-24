import { FoldAccordion } from "@/components/ui/fold-accordion";

export interface FaqItem {
  content: string;
  id: string;
  title: string;
}

const ITEMS: FaqItem[] = [
  { content: "Run one command per component. The file is copied into your project and you own it from then on.", id: "install", title: "How do I install a component?" },
  { content: "Only Motion, plus lucide-react for a few icons. The command installs them for you.", id: "deps", title: "What does it depend on?" },
  { content: "Yes. Components use your theme tokens for neutrals and Tailwind colours for the accent, so change them in one place.", id: "theme", title: "Can I change the colours?" },
  { content: "Anything that moves a lot checks the reduced motion setting and tones itself down.", id: "a11y", title: "Does it respect reduced motion?" },
  { content: "Yes, for personal and commercial projects. Keep a copy of the licence in your repo.", id: "licence", title: "Can I use it commercially?" },
];

export default function FaqFold({
  className = "mx-auto flex w-full max-w-2xl flex-col items-center gap-8 px-6 py-20",
  heading = "Common questions",
  items = ITEMS,
}: {
  /** Classes for the section wrapper. */
  className?: string;
  /** Leave empty to hide the heading. */
  heading?: string;
  items?: FaqItem[];
}) {
  return (
    <section className={className}>
      {heading && <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.02] font-semibold tracking-[-0.055em] text-balance">{heading}</h2>}
      <FoldAccordion className="max-w-2xl rounded-3xl border bg-card px-5 shadow-sm" defaultOpen={items[0]?.id} items={items} />
    </section>
  );
}
