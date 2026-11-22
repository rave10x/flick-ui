import { Button, Container, HEADING, type Link, Reveal, SectionHead } from "./ui";

export interface Tier {
  blurb: string;
  cta: Link;
  features: string[];
  featured?: boolean;
  name: string;
  price: string;
  unit?: string;
}

export interface PricingProps {
  id?: string;
  sub?: string;
  tiers: Tier[];
  title: string;
}

export function Pricing({ id = "pricing", sub, tiers, title }: PricingProps) {
  return (
    <section id={id}>
      <Container className="flex flex-col gap-12 py-16 lg:py-24">
        <Reveal>
          <SectionHead align="center" sub={sub} title={title} />
        </Reveal>
        <div className="grid items-stretch gap-5 md:grid-cols-3">
          {tiers.slice(0, 3).map((tier, i) => (
            <Reveal
              className={`flex min-w-0 flex-col gap-6 rounded-3xl p-7 ${tier.featured ? "bg-foreground text-background shadow-xl" : "border-border bg-card border"}`}
              delay={i * 0.07}
              key={tier.name}
            >
              <div className="flex flex-col gap-1">
                <p className="font-mono text-xs tracking-[0.16em] uppercase opacity-70">{tier.name}</p>
                <p className={`${HEADING} text-4xl font-semibold tracking-tight`}>
                  {tier.price}
                  {tier.unit ? <span className="text-base font-normal opacity-60"> / {tier.unit}</span> : null}
                </p>
                <p className="opacity-70">{tier.blurb}</p>
              </div>
              <ul className="flex flex-1 flex-col gap-2.5 text-[15px]">
                {tier.features.map((feature) => (
                  <li className="flex items-start gap-2.5" key={feature}>
                    <span aria-hidden className="bg-brand text-brand-ink mt-0.5 grid size-4 shrink-0 place-items-center rounded-full text-[10px] font-bold">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button href={tier.cta.href} variant={tier.featured ? "primary" : "ghost"}>
                {tier.cta.label}
              </Button>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
