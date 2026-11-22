export const THEMES = [
  { id: "blue", label: "Blueprint", swatch: "#1f5fff" },
  { id: "emerald", label: "Emerald", swatch: "#0f9d6b" },
  { id: "amber", label: "Amber", swatch: "#d99a06" },
  { id: "graphite", label: "Graphite", swatch: "#3b4a63" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

/**
 * Apply a change to <html> inside a View Transition, so the new look
 * expands from the top-right corner until it covers the whole screen.
 */
export function transitionTheme(change: () => void) {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof document.startViewTransition !== "function") {
    change();
    return;
  }
  const x = window.innerWidth;
  const y = 0;
  const radius = Math.hypot(window.innerWidth, window.innerHeight);
  const t = document.startViewTransition(change);
  t.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
}

export function setTheme(id: ThemeId) {
  transitionTheme(() => {
    document.documentElement.dataset.theme = id;
    try { localStorage.setItem("color-theme", id); } catch {}
  });
}

export function setMode(dark: boolean) {
  transitionTheme(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  });
}
