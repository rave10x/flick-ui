import { Button, Container, HEADING, type Link, Photo, Reveal, Title } from "./ui";

export interface HeroProps {
  eyebrow?: string;
  highlight?: string;
  id?: string;
  image: string;
  primary: Link;
  secondary?: Link;
  sub: string;
  title: string;
  variant?: "center" | "editorial" | "split";
}

function Buttons({ primary, secondary, center = false }: { center?: boolean; primary: Link; secondary?: Link }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${center ? "justify-center" : ""}`}>
      <Button href={primary.href}>{primary.label}</Button>
      {secondary?.label ? (
        <Button href={secondary.href} variant="ghost">
          {secondary.label}
        </Button>
      ) : null}
    </div>
  );
}

function Eyebrow({ text }: { text?: string }) {
  return text ? (
    <p className="border-border bg-card inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm">
      <span className="bg-brand size-2 rounded-full" />
      {text}
    </p>
  ) : null;
}

export function Hero({ eyebrow, highlight, id = "top", image, primary, secondary, sub, title, variant = "center" }: HeroProps) {
  if (variant === "split") {
    return (
      <section id={id}>
        <Container className="grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
          <Reveal className="flex min-w-0 flex-col items-start gap-6">
            <Eyebrow text={eyebrow} />
            <h1 className={`${HEADING} text-4xl leading-[1.04] font-semibold tracking-tight text-balance md:text-6xl`}>
              <Title highlight={highlight} text={title} />
            </h1>
            <p className="text-muted-foreground max-w-xl text-lg text-pretty">{sub}</p>
            <Buttons primary={primary} secondary={secondary} />
          </Reveal>
          <Reveal className="min-w-0" delay={0.1}>
            <Photo alt="" className="border-border aspect-[4/3.4] w-full rounded-3xl border shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)]" src={image} />
          </Reveal>
        </Container>
      </section>
    );
  }

  if (variant === "editorial") {
    return (
      <section id={id}>
        <Container className="py-16 lg:py-24">
          <Reveal className="flex flex-col items-start gap-7">
            <Eyebrow text={eyebrow} />
            <h1 className={`${HEADING} max-w-5xl text-5xl leading-[0.98] font-semibold tracking-tighter text-balance md:text-8xl`}>
              <Title highlight={highlight} text={title} />
            </h1>
            <div className="grid w-full items-end gap-6 md:grid-cols-[1fr_auto]">
              <p className="text-muted-foreground max-w-xl text-lg text-pretty">{sub}</p>
              <Buttons primary={primary} secondary={secondary} />
            </div>
          </Reveal>
          <Reveal className="mt-12" delay={0.1}>
            <Photo alt="" className="border-border aspect-[21/9] w-full rounded-3xl border" src={image} />
          </Reveal>
        </Container>
      </section>
    );
  }

  return (
    <section id={id}>
      <Container className="py-16 lg:py-24">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <Eyebrow text={eyebrow} />
          <h1 className={`${HEADING} text-4xl leading-[1.04] font-semibold tracking-tight text-balance md:text-6xl`}>
            <Title highlight={highlight} text={title} />
          </h1>
          <p className="text-muted-foreground max-w-xl text-lg text-pretty">{sub}</p>
          <Buttons center primary={primary} secondary={secondary} />
        </Reveal>
        <Reveal className="mt-14" delay={0.12}>
          <Photo alt="" className="border-border aspect-[16/8] w-full rounded-3xl border shadow-[0_30px_60px_-30px_rgb(0_0_0/0.35)]" src={image} />
        </Reveal>
      </Container>
    </section>
  );
}
