"use client";

import { Moon, Palette, Sun } from "@phosphor-icons/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ACCENTS, setAccent, setMode, type AccentId } from "@/lib/kern-theme";

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributeFilter: ["class", "data-accent"] });
  return () => obs.disconnect();
}
const getDark = () => document.documentElement.classList.contains("dark");
const getAccent = () => (document.documentElement.dataset.accent as AccentId) || "flare";

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getDark, () => false);
  const accent = useSyncExternalStore(subscribe, getAccent, () => "flare" as AccentId);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", down); document.removeEventListener("keydown", key); };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-label="Change theme" aria-expanded={open} className="grid size-10 place-items-center rounded-xl border border-border bg-card transition-transform hover:scale-105 active:scale-95">
        <Palette size={18} />
      </button>
      {open && (
        <div role="dialog" aria-label="Theme" className="absolute right-0 top-12 z-50 w-60 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Accent</p>
          <div className="mt-2 flex gap-2">
            {ACCENTS.map((a) => (
              <button key={a.id} type="button" onClick={() => setAccent(a.id)} aria-label={a.label} aria-pressed={accent === a.id}
                className={`size-9 rounded-lg transition-transform hover:scale-110 ${accent === a.id ? "ring-2 ring-foreground ring-offset-2 ring-offset-card" : ""}`} style={{ background: a.swatch }} />
            ))}
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Mode</p>
          <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-surface p-1 text-sm">
            {([false, true] as const).map((d) => (
              <button key={String(d)} type="button" onClick={() => setMode(d)} aria-pressed={dark === d}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 transition-colors ${dark === d ? "bg-foreground font-medium text-background" : "text-muted-foreground"}`}>
                {d ? <Moon size={15} /> : <Sun size={15} />}
                {d ? "Dark" : "Light"}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
