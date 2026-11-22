import { Container, HEADING, Reveal } from "./ui";

export interface StatsProps {
  id?: string;
  items: { label: string; value: string }[];
}

export function Stats({ id = "stats", items }: StatsProps) {
  return (
    <section id={id}>
      <Container className="py-12 lg:py-16">
        <Reveal className="border-border bg-card grid overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div className="border-border flex flex-col gap-1 border-b p-7 last:border-b-0 sm:border-r lg:border-b-0 lg:last:border-r-0" key={item.label}>
              <p className={`${HEADING} text-4xl font-semibold tracking-tight`}>{item.value}</p>
              <p className="text-muted-foreground text-sm">{item.label}</p>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
