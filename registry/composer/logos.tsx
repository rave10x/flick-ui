import { Container, Reveal } from "./ui";

export interface LogosProps {
  id?: string;
  items: string[];
  title: string;
}

export function Logos({ id = "logos", items, title }: LogosProps) {
  return (
    <section className="border-border border-y" id={id}>
      <Container className="flex flex-col items-center gap-6 py-10">
        <Reveal>
          <p className="text-muted-foreground text-center text-sm">{title}</p>
        </Reveal>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {items.map((item) => (
            <li className="text-muted-foreground/80 text-lg font-semibold tracking-tight" key={item}>
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
