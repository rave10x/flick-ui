"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ACCENTS, setAccent, setMode, type AccentId } from "@/lib/tidemark-theme";

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributeFilter: ["class", "data-accent"] });
  return () => obs.disconnect();
}
const getDark = () => document.documentElement.classList.contains("dark");
const getAccent = () => (document.documentElement.dataset.accent as AccentId) || "lime";

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getDark, () => false);
  const accent = useSyncExternalStore(subscribe, getAccent, () => "lime" as AccentId);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Change theme"
        aria-expanded={open}
        className="grid size-10 place-items-center rounded-full border border-foreground/15 transition-transform hover:scale-105 active:scale-95"
      >
        <span className="size-4 rounded-full bg-signal ring-2 ring-background" />
      </button>
      {open && (
        <div role="dialog" aria-label="Theme" className="absolute right-0 top-13 z-50 w-56 rounded-2xl border border-border bg-card p-3 shadow-[var(--shadow-soft)]">
          <p className="px-1 pb-2 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Accent</p>
          <div className="flex gap-2 px-1">
            {ACCENTS.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setAccent(a.id)}
                aria-label={a.label}
                aria-pressed={accent === a.id}
                className={`size-8 rounded-full transition-transform hover:scale-110 ${accent === a.id ? "ring-2 ring-foreground ring-offset-2 ring-offset-card" : ""}`}
                style={{ background: a.swatch }}
              />
            ))}
          </div>
          <p className="px-1 pb-2 pt-4 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Mode</p>
          <div className="grid grid-cols-2 gap-1 rounded-full bg-surface p-1 text-sm">
            {([false, true] as const).map((d) => (
              <button
                key={String(d)}
                type="button"
                onClick={() => setMode(d)}
                aria-pressed={dark === d}
                className={`rounded-full py-1.5 transition-colors ${dark === d ? "bg-foreground font-medium text-background" : "text-muted-foreground"}`}
              >
                {d ? "Dark" : "Light"}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
