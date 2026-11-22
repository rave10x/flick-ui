import { Container, HEADING, type Link } from "./ui";

export interface FooterProps {
  blurb: string;
  columns: { links: Link[]; title: string }[];
  copyright: string;
  email: string;
  id?: string;
  name: string;
}

export function Footer({ blurb, columns, copyright, email, id = "footer", name }: FooterProps) {
  return (
    <footer className="border-border border-t" id={id}>
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="flex max-w-xs flex-col gap-3">
          <p className={`${HEADING} flex items-center gap-2 text-lg font-semibold tracking-tight`}>
            <span className="bg-brand text-brand-ink grid size-7 place-items-center rounded-lg text-sm font-bold">{name.slice(0, 1)}</span>
            {name}
          </p>
          <p className="text-muted-foreground text-sm">{blurb}</p>
          <a className="text-sm font-medium underline-offset-4 hover:underline" href={`mailto:${email}`}>
            {email}
          </a>
        </div>
        {columns.slice(0, 3).map((column) => (
          <div className="flex flex-col gap-3" key={column.title}>
            <p className="font-mono text-xs tracking-[0.16em] uppercase opacity-60">{column.title}</p>
            <ul className="flex flex-col gap-2 text-sm">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a className="text-muted-foreground hover:text-foreground transition-colors" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-border border-t">
        <Container className="text-muted-foreground py-6 text-sm">{copyright}</Container>
      </div>
    </footer>
  );
}
