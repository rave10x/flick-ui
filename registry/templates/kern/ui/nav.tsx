"use client";

import { Logo } from "./fx";
import { ThemeToggle } from "./theme-toggle";

/** A quiet top bar. The sections live in the dock at the bottom of the screen. */
export function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 md:px-8">
        <a href="#top" aria-label="Back to the top"><Logo /></a>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#contact" className="hidden h-10 items-center rounded-xl bg-foreground px-4 text-sm font-semibold text-background transition-transform hover:-translate-y-px sm:inline-flex">Book a call</a>
        </div>
      </div>
    </header>
  );
}
