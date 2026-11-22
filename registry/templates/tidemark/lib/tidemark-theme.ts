export const ACCENTS = [
  { id: "lime", label: "Lime", swatch: "#c6f135" },
  { id: "sky", label: "Sky", swatch: "#8fd0ff" },
  { id: "sun", label: "Sun", swatch: "#ffd84d" },
  { id: "mint", label: "Mint", swatch: "#6fe3b0" },
] as const;

export type AccentId = (typeof ACCENTS)[number]["id"];

/** Run a change inside a View Transition so the new look grows out of the top-right corner. */
function reveal(change: () => void) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof document.startViewTransition !== "function") return change();
  const x = window.innerWidth;
  const r = Math.hypot(window.innerWidth, window.innerHeight);
  document
    .startViewTransition(change)
    .ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px 0px)`, `circle(${r}px at ${x}px 0px)`] },
        { duration: 800, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      ),
    )
    .catch(() => {});
}

export function setAccent(id: AccentId) {
  reveal(() => {
    document.documentElement.dataset.accent = id;
    try { localStorage.setItem("tm-accent", id); } catch {}
  });
}

export function setMode(dark: boolean) {
  reveal(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("tm-mode", dark ? "dark" : "light"); } catch {}
  });
}
