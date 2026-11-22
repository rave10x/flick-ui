import { Container, HEADING, Photo, Reveal, SectionHead } from "./ui";

export interface FeatureItem {
  body: string;
  image?: string;
  title: string;
}

export interface FeaturesProps {
  eyebrow?: string;
  id?: string;
  items: FeatureItem[];
  sub?: string;
  title: string;
  variant?: "bento" | "grid" | "rows";
}

const num = (i: number) => String(i + 1).padStart(2, "0");

export function Features({ eyebrow, id = "features", items, sub, title, variant = "grid" }: FeaturesProps) {
  return (
    <section id={id}>
      <Container className="flex flex-col gap-12 py-16 lg:py-24">
        <Reveal>
          <SectionHead eyebrow={eyebrow} sub={sub} title={title} />
        </Reveal>

        {variant === "rows" ? (
          <div className="flex flex-col gap-16">
            {items.map((item, i) => (
              <Reveal className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`} key={item.title}>
                <div className="flex min-w-0 flex-col items-start gap-4">
                  <span className="bg-brand text-brand-ink grid size-10 place-items-center rounded-xl font-mono text-sm font-semibold">{num(i)}</span>
                  <h3 className={`${HEADING} text-2xl font-semibold tracking-tight md:text-3xl`}>{item.title}</h3>
                  <p className="text-muted-foreground max-w-md text-lg text-pretty">{item.body}</p>
                </div>
                {item.image ? <Photo alt="" className="border-border aspect-[4/3] w-full rounded-2xl border" src={item.image} /> : <div className="bg-surface aspect-[4/3] w-full rounded-2xl" />}
              </Reveal>
            ))}
          </div>
        ) : null}

        {variant === "grid" ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <Reveal className="border-border bg-card flex min-w-0 flex-col gap-3 rounded-2xl border p-6" delay={(i % 3) * 0.07} key={item.title}>
                <span className="bg-surface text-brand grid size-10 place-items-center rounded-xl font-mono text-sm font-semibold">{num(i)}</span>
                <h3 className={`${HEADING} text-xl font-semibold tracking-tight`}>{item.title}</h3>
                <p className="text-muted-foreground text-pretty">{item.body}</p>
              </Reveal>
            ))}
          </div>
        ) : null}

        {variant === "bento" ? (
          <div className="grid gap-4 md:grid-cols-3">
            {items.slice(0, 5).map((item, i) => {
              const big = i === 0;
              return (
                <Reveal
                  className={`border-border relative flex min-h-56 min-w-0 flex-col justify-end gap-2 overflow-hidden rounded-2xl border p-6 ${
                    big ? "bg-foreground text-background md:col-span-2 md:row-span-2 md:min-h-[28rem]" : "bg-card"
                  }`}
                  delay={(i % 3) * 0.07}
                  key={item.title}
                >
                  {big && item.image ? <Photo alt="" className="absolute inset-0 size-full opacity-40" src={item.image} /> : null}
                  <div className="relative flex flex-col gap-2">
                    <h3 className={`${HEADING} text-xl font-semibold tracking-tight ${big ? "md:text-3xl" : ""}`}>{item.title}</h3>
                    <p className={`text-pretty ${big ? "max-w-md opacity-80" : "text-muted-foreground"}`}>{item.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
