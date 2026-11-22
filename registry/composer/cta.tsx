import { Container, HEADING, type Link, Reveal } from "./ui";

export interface CtaProps {
  button: Link;
  id?: string;
  sub: string;
  title: string;
}

export function Cta({ button, id = "contact", sub, title }: CtaProps) {
  return (
    <section id={id}>
      <Container className="py-12 lg:py-20">
        <Reveal className="bg-brand text-brand-ink relative flex flex-col items-center gap-5 overflow-hidden rounded-3xl px-6 py-16 text-center">
          <div aria-hidden className="absolute inset-0 opacity-15" style={{ backgroundImage: "radial-gradient(currentColor 1px, transparent 1.2px)", backgroundSize: "14px 14px" }} />
          <h2 className={`${HEADING} relative max-w-xl text-3xl leading-[1.1] font-semibold tracking-tight text-balance md:text-5xl`}>{title}</h2>
          <p className="relative max-w-md text-lg opacity-85">{sub}</p>
          <span className="relative">
            <a className="bg-background text-foreground inline-block rounded-xl px-6 py-3 font-medium shadow-lg transition-transform hover:-translate-y-px" href={button.href}>
              {button.label}
            </a>
          </span>
        </Reveal>
      </Container>
    </section>
  );
}
