import { Container, HEADING, Photo, Reveal, SectionHead } from "./ui";

export interface Testimonial {
  image?: string;
  name: string;
  quote: string;
  role: string;
}

export interface TestimonialsProps {
  id?: string;
  items: Testimonial[];
  title: string;
  variant?: "cards" | "quote";
}

function Person({ item }: { item: Testimonial }) {
  return (
    <div className="flex items-center gap-3">
      {item.image ? <Photo alt="" className="size-10 rounded-full" src={item.image} /> : <span className="bg-brand text-brand-ink grid size-10 place-items-center rounded-full font-semibold">{item.name.slice(0, 1)}</span>}
      <p className="text-sm leading-tight">
        <b className="block font-semibold">{item.name}</b>
        <span className="text-muted-foreground">{item.role}</span>
      </p>
    </div>
  );
}

export function Testimonials({ id = "testimonials", items, title, variant = "cards" }: TestimonialsProps) {
  const [lead, ...rest] = items;
  return (
    <section className="bg-surface" id={id}>
      <Container className="flex flex-col gap-12 py-16 lg:py-24">
        <Reveal>
          <SectionHead title={title} />
        </Reveal>
        {variant === "quote" && lead ? (
          <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <Reveal className="bg-foreground text-background flex flex-col justify-between gap-10 rounded-3xl p-8 md:p-10">
              <p className={`${HEADING} text-2xl leading-snug font-medium text-balance md:text-3xl`}>“{lead.quote}”</p>
              <Person item={lead} />
            </Reveal>
            <div className="flex flex-col gap-5">
              {rest.slice(0, 2).map((item, i) => (
                <Reveal className="border-border bg-card flex flex-1 flex-col justify-between gap-6 rounded-3xl border p-7" delay={0.08 * (i + 1)} key={item.name}>
                  <p className="text-pretty">“{item.quote}”</p>
                  <Person item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {items.slice(0, 3).map((item, i) => (
              <Reveal className="border-border bg-card flex min-w-0 flex-col justify-between gap-8 rounded-2xl border p-6" delay={0.07 * i} key={item.name}>
                <p className="text-pretty">“{item.quote}”</p>
                <Person item={item} />
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
