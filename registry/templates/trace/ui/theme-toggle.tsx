"use client";

import { Moon, Palette, Sun } from "@phosphor-icons/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ACCENTS, setAccent, setMode, type AccentId } from "@/lib/trace-theme";

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributeFilter: ["class", "data-accent"] });
  return () => obs.disconnect();
}

const getDark = () => document.documentElement.classList.contains("dark");
const getAccent = () => (document.documentElement.dataset.accent as AccentId) || "solder";

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getDark, () => false);
  const accent = useSyncExternalStore(subscribe, getAccent, () => "solder" as AccentId);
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
    <div className="relative" ref={ref}>
      <button
        aria-expanded={open}
        aria-label="Theme and accent"
        className="grid size-10 cursor-pointer place-items-center rounded-xl border border-border bg-card text-foreground transition-transform hover:scale-105 active:scale-95"
        onClick={() => setOpen((o) => !o)}
        type="button"
      >
        <Palette size={18} />
      </button>
      {open && (
        <div
          aria-label="Theme settings"
          className="absolute top-12 right-0 z-50 w-60 rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)]"
          role="dialog"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Solder accent</p>
          <div className="mt-2 flex gap-2">
            {ACCENTS.map((a) => (
              <button
                aria-label={a.label}
                aria-pressed={accent === a.id}
                className={`size-9 cursor-pointer rounded-lg transition-transform hover:scale-110 ${
                  accent === a.id ? "ring-2 ring-foreground ring-offset-2 ring-offset-card" : ""
                }`}
                key={a.id}
                onClick={() => setAccent(a.id)}
                style={{ background: a.swatch }}
                type="button"
              />
            ))}
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Surface</p>
          <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-surface p-1 text-sm">
            {([false, true] as const).map((d) => (
              <button
                aria-pressed={dark === d}
                className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 transition-colors ${
                  dark === d ? "bg-foreground font-medium text-background" : "text-muted-foreground"
                }`}
                key={String(d)}
                onClick={() => setMode(d)}
                type="button"
              >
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
