"use client";

import { useState } from "react";
import { Button, HEADING, type Link } from "./ui";

export interface NavProps {
  cta: Link;
  links: Link[];
  name: string;
  variant?: "bar" | "pill";
}

export function Nav({ cta, links, name, variant = "bar" }: NavProps) {
  const [open, setOpen] = useState(false);
  const pill = variant === "pill";

  return (
    <header className={`sticky top-0 z-40 ${pill ? "px-3 pt-3" : "border-border bg-background/80 border-b backdrop-blur-xl"}`}>
      <div
        className={`mx-auto flex w-full max-w-[1180px] items-center justify-between gap-4 px-5 md:px-8 ${
          pill ? "border-border bg-background/85 h-14 rounded-2xl border shadow-sm backdrop-blur-xl" : "h-16"
        }`}
      >
        <a className={`${HEADING} flex items-center gap-2 text-lg font-semibold tracking-tight`} href="#top">
          <span className="bg-brand text-brand-ink grid size-7 place-items-center rounded-lg text-sm font-bold">{name.slice(0, 1)}</span>
          {name}
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a className="text-muted-foreground hover:text-foreground rounded-lg px-3 py-2 text-sm font-medium transition-colors" href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden md:block">
            <Button href={cta.href}>{cta.label}</Button>
          </span>
          <button
            aria-expanded={open}
            aria-label="Menu"
            className="border-border grid size-10 place-items-center rounded-xl border md:hidden"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            <span className="grid gap-1">
              <span className="bg-foreground block h-0.5 w-4 rounded" />
              <span className="bg-foreground block h-0.5 w-4 rounded" />
            </span>
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-border bg-background mx-3 mt-2 grid gap-1 rounded-2xl border p-3 md:hidden">
          {links.map((link) => (
            <a className="rounded-lg px-3 py-2.5 text-sm font-medium" href={link.href} key={link.label} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <Button href={cta.href}>{cta.label}</Button>
        </div>
      ) : null}
    </header>
  );
}
