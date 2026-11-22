"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { setMode, setTheme, THEMES, type ThemeId } from "@/lib/fathom-theme";

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributeFilter: ["class", "data-theme"] });
  return () => obs.disconnect();
}
const getDark = () => document.documentElement.classList.contains("dark");
const getTheme = () => (document.documentElement.dataset.theme as ThemeId) || "blue";

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getDark, () => false);
  const theme = useSyncExternalStore(subscribe, getTheme, () => "blue" as ThemeId);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Change theme"
        aria-expanded={open}
        className="grid size-9 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-surface"
      >
        <span className="size-4 rounded-full ring-2 ring-background" style={{ background: "var(--brand)", boxShadow: "0 0 0 1px var(--rail)" }} />
      </button>
      {open && (
        <div role="dialog" aria-label="Theme" className="absolute right-0 top-12 w-56 rounded-2xl border border-border bg-card p-3 shadow-[var(--shadow-soft)]">
          <p className="px-1 pb-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Color</p>
          <div className="grid grid-cols-2 gap-1.5">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                aria-pressed={theme === t.id}
                className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-sm transition-colors ${theme === t.id ? "border-brand bg-surface" : "border-border hover:bg-surface"}`}
              >
                <span className="size-3.5 rounded-full" style={{ background: t.swatch }} />
                {t.label}
              </button>
            ))}
          </div>
          <p className="px-1 pb-2 pt-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Mode</p>
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-surface p-1 text-sm">
            {([false, true] as const).map((d) => (
              <button
                key={String(d)}
                type="button"
                onClick={() => setMode(d)}
                aria-pressed={dark === d}
                className={`rounded-lg py-1.5 transition-colors ${dark === d ? "bg-card font-medium shadow-sm" : "text-muted-foreground"}`}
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
