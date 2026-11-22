import { Container, Reveal, SectionHead } from "./ui";

export interface FaqProps {
  id?: string;
  items: { a: string; q: string }[];
  title: string;
}

export function Faq({ id = "faq", items, title }: FaqProps) {
  return (
    <section id={id}>
      <Container className="grid gap-10 py-16 lg:grid-cols-[1fr_1.6fr] lg:py-24">
        <Reveal>
          <SectionHead title={title} />
        </Reveal>
        <Reveal className="border-border bg-card divide-border divide-y rounded-2xl border" delay={0.08}>
          {items.map((item) => (
            <details className="group px-5 py-4" key={item.q}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="bg-surface text-brand grid size-6 shrink-0 place-items-center rounded-full transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="text-muted-foreground mt-3 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
