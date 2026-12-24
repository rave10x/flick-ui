export const ACCENTS = [
  { id: "solder", label: "Solder", swatch: "#0c7c53" },
  { id: "copper", label: "Copper", swatch: "#c84a16" },
  { id: "cobalt", label: "Cobalt", swatch: "#1d4ed8" },
  { id: "graphite", label: "Graphite", swatch: "#18201d" },
] as const;

export type AccentId = (typeof ACCENTS)[number]["id"];

/** Run a theme change inside a View Transition expanding from the top-right corner. */
function reveal(change: () => void) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof document.startViewTransition !== "function") {
    change();
    return;
  }
  const x = window.innerWidth;
  const r = Math.hypot(window.innerWidth, window.innerHeight);
  document
    .startViewTransition(change)
    .ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px 0px)`, `circle(${r}px at ${x}px 0px)`] },
        { duration: 760, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
      )
    )
    .catch(() => {});
}

export function setAccent(id: AccentId) {
  reveal(() => {
    document.documentElement.dataset.accent = id;
    try {
      localStorage.setItem("tr-accent", id);
    } catch {}
  });
}

export function setMode(dark: boolean) {
  reveal(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("tr-mode", dark ? "dark" : "light");
    } catch {}
  });
}
