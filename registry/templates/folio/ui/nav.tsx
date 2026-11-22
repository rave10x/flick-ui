"use client";

import { useEffect, useState } from "react";
import { Magnetic } from "./fx";
import { Palette, usePaletteShortcut } from "./palette";
import { NAV, SITE } from "./site";
import { ThemeToggle } from "./theme-toggle";

function LocalTime() {
  const [t, setT] = useState("--:--");
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: SITE.timezone }).format(new Date()));
    f();
    const id = setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="pf-mono tabular-nums">{t}</span>;
}
export { LocalTime };

export function Nav() {
  const [open, setOpen] = useState(false);
  usePaletteShortcut(() => setOpen(true));
  return (
    <>
      <header className="fixed inset-x-0 top-3 z-50 px-3">
        <nav aria-label="Primary" className="mx-auto flex h-14 max-w-[1100px] items-center justify-between rounded-2xl border border-border bg-background/75 pl-5 pr-2.5 shadow-[var(--shadow-soft)] backdrop-blur-xl">
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="grid size-7 place-items-center rounded-lg bg-pulse text-[13px] font-bold text-pulse-ink">{SITE.name[0]}</span>
            <span className="hidden sm:inline">{SITE.name}</span>
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="group relative rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {n.label}
                  <span className="absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-pulse transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 pr-1 text-xs text-muted-foreground lg:flex">
              <span className="size-1.5 rounded-full bg-pulse" /> {SITE.location.split(",")[0]} <LocalTime />
            </span>
            <button type="button" onClick={() => setOpen(true)} aria-label="Open command palette" className="pf-mono hidden items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground sm:flex">
              <kbd>⌘</kbd><kbd>K</kbd>
            </button>
            <ThemeToggle />
            <Magnetic>
              <a href="#contact" className="inline-block rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform active:scale-95">Hire me</a>
            </Magnetic>
          </div>
        </nav>
      </header>
      <Palette open={open} onClose={() => setOpen(false)} />
    </>
  );
}
