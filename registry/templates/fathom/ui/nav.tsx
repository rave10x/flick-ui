import { Fragment } from "react";
import { Logo } from "./frame";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  { href: "#process", label: "Process" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#pricing", label: "Pricing" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 max-w-[860px] items-center rounded-2xl border border-border bg-background/85 pl-4 pr-2 shadow-[var(--shadow-soft)] backdrop-blur-md"
      >
        <a href="#top" className="shrink-0 pr-4 text-[17px]">
          <Logo />
        </a>
        <span className="hidden h-full border-l border-dotted border-rail md:block" />
        <ul className="hidden flex-1 items-center justify-center gap-3 text-sm font-medium md:flex">
          {LINKS.map((l, i) => (
            <Fragment key={l.href}>
              {i > 0 && <li aria-hidden className="size-1 rounded-full bg-brand" />}
              <li>
                <a href={l.href} className="rounded-md px-1.5 py-1 text-foreground/80 transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            </Fragment>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2 md:ml-0 md:border-l md:border-dotted md:border-rail md:pl-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="rounded-xl bg-brand px-4 py-2 text-sm font-medium text-brand-ink shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25),0_6px_16px_-6px_var(--brand)] transition-transform hover:-translate-y-px active:translate-y-0"
          >
            Talk to us
          </a>
        </div>
      </nav>
    </header>
  );
}
