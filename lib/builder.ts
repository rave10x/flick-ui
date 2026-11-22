/** Pure helpers for the Flick brand builder: colour maths, presets and CSS output. */

export type Mode = "light" | "dark";

export interface BuilderConfig {
  accent: string;
  mode: Mode;
  neutral: NeutralId;
  /** Corner radius in px. null keeps the template's own value. */
  radius: number | null;
  template: string;
}

/** CSS variable names each template uses for its accent colour. */
export const ACCENT_VARS: Record<string, { color: string; ink: string }> = {
  fathom: { color: "--brand", ink: "--brand-ink" },
  folio: { color: "--pulse", ink: "--pulse-ink" },
  joist: { color: "--pop", ink: "--pop-ink" },
  tidemark: { color: "--signal", ink: "--signal-ink" },
};

export const DEFAULT_RADIUS = 10;

export const ACCENTS = [
  { hex: "#1f5fff", label: "Blueprint" },
  { hex: "#0f9d6b", label: "Emerald" },
  { hex: "#d99a06", label: "Amber" },
  { hex: "#0e9aa7", label: "Teal" },
  { hex: "#ea580c", label: "Orange" },
  { hex: "#65a30d", label: "Lime" },
  { hex: "#0ea5e9", label: "Sky" },
  { hex: "#3b4a63", label: "Graphite" },
] as const;

type Tokens = Record<string, string>;

export const NEUTRALS = {
  default: { dark: {}, label: "Template", light: {} },
  mono: {
    dark: {
      "--background": "#0a0a0a",
      "--border": "#222222",
      "--card": "#111111",
      "--foreground": "#f5f5f5",
      "--muted-foreground": "#8f8f8f",
      "--surface": "#0d0d0d",
    },
    label: "Mono",
    light: {
      "--background": "#f5f5f5",
      "--border": "#e0e0e0",
      "--card": "#ffffff",
      "--foreground": "#0a0a0a",
      "--muted-foreground": "#6b6b6b",
      "--surface": "#ececec",
    },
  },
  paper: {
    dark: {
      "--background": "#14120e",
      "--border": "#2a2721",
      "--card": "#1a1814",
      "--foreground": "#f2efe6",
      "--muted-foreground": "#a39d90",
      "--surface": "#171510",
    },
    label: "Paper",
    light: {
      "--background": "#f6f3ec",
      "--border": "#ddd8cb",
      "--card": "#ffffff",
      "--foreground": "#1c1a16",
      "--muted-foreground": "#6b665b",
      "--surface": "#efebe0",
    },
  },
  slate: {
    dark: {
      "--background": "#060d1c",
      "--border": "#1c2a47",
      "--card": "#0d1933",
      "--foreground": "#eaf0fb",
      "--muted-foreground": "#93a3bf",
      "--surface": "#0b1630",
    },
    label: "Slate",
    light: {
      "--background": "#ffffff",
      "--border": "#dde4ef",
      "--card": "#ffffff",
      "--foreground": "#0b1b3a",
      "--muted-foreground": "#5b6b85",
      "--surface": "#f3f6fb",
    },
  },
} satisfies Record<string, { dark: Tokens; label: string; light: Tokens }>;

export type NeutralId = keyof typeof NEUTRALS;

/* ---------- colour maths ---------- */

const HEX = /^#?([0-9a-f]{6})$/i;

export const normalizeHex = (value: string): string | null => {
  const match = HEX.exec(value.trim());
  return match ? `#${match[1].toLowerCase()}` : null;
};

const toRgb = (hex: string): [number, number, number] => {
  const n = Number.parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const toHex = (r: number, g: number, b: number) =>
  `#${[r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("")}`;

const rgbToHsl = (r: number, g: number, b: number): [number, number, number] => {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) {
    return [0, 0, l];
  }
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  if (max === rn) {
    h = (gn - bn) / d + (gn < bn ? 6 : 0);
  } else if (max === gn) {
    h = (bn - rn) / d + 2;
  } else {
    h = (rn - gn) / d + 4;
  }
  return [h / 6, s, l];
};

const hslToRgb = (h: number, s: number, l: number): [number, number, number] => {
  if (s === 0) {
    return [l * 255, l * 255, l * 255];
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const channel = (t: number) => {
    let x = t;
    if (x < 0) x += 1;
    if (x > 1) x -= 1;
    if (x < 1 / 6) return p + (q - p) * 6 * x;
    if (x < 1 / 2) return q;
    if (x < 2 / 3) return p + (q - p) * (2 / 3 - x) * 6;
    return p;
  };
  return [channel(h + 1 / 3) * 255, channel(h) * 255, channel(h - 1 / 3) * 255];
};

const luminance = (hex: string) => {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** Text colour that stays readable on top of the given background. */
export const inkFor = (hex: string) => (luminance(hex) > 0.4 ? "#0b0b0d" : "#ffffff");

/** Brighter sibling of an accent so it holds up on dark surfaces. */
export const forDark = (hex: string) => {
  const [h, s, l] = rgbToHsl(...toRgb(hex));
  return toHex(...hslToRgb(h, Math.min(1, s * 0.95), Math.min(0.68, Math.max(l + 0.12, 0.56))));
};

/* ---------- token output ---------- */

/** All CSS variables the builder sets for one mode. */
export const tokensFor = (config: BuilderConfig, mode: Mode): Tokens => {
  const vars = ACCENT_VARS[config.template];
  const out: Tokens = {};
  if (config.radius !== null) {
    out["--radius"] = `${config.radius}px`;
  }
  if (vars) {
    const color = mode === "dark" ? forDark(config.accent) : config.accent;
    out[vars.color] = color;
    out[vars.ink] = inkFor(color);
  }
  Object.assign(out, NEUTRALS[config.neutral][mode]);
  return out;
};

const block = (selector: string, tokens: Tokens) =>
  Object.keys(tokens).length
    ? `${selector} {\n${Object.entries(tokens)
        .map(([k, v]) => `  ${k}: ${v};`)
        .join("\n")}\n}`
    : "";

/** CSS to append to globals.css after installing the template. */
export const buildCss = (config: BuilderConfig, name: string) => {
  const light = tokensFor(config, "light");
  const dark = tokensFor(config, "dark");
  // --radius is mode independent, keep it in :root only.
  delete dark["--radius"];
  return [`/* Flick UI brand: ${name}. Paste at the end of app/globals.css */`, block(":root", light), block(".dark", dark)]
    .filter(Boolean)
    .join("\n");
};

/* ---------- share links ---------- */

export const encodeConfig = (config: BuilderConfig) => btoa(JSON.stringify(config));

export const decodeConfig = (raw: string, fallback: BuilderConfig): BuilderConfig => {
  try {
    const parsed = JSON.parse(atob(raw)) as Partial<BuilderConfig>;
    const accent = normalizeHex(parsed.accent ?? "") ?? fallback.accent;
    const neutral = parsed.neutral && parsed.neutral in NEUTRALS ? parsed.neutral : fallback.neutral;
    const template = parsed.template && parsed.template in ACCENT_VARS ? parsed.template : fallback.template;
    const radius = typeof parsed.radius === "number" ? Math.max(0, Math.min(32, parsed.radius)) : null;
    return { accent, mode: parsed.mode === "dark" ? "dark" : "light", neutral, radius, template };
  } catch {
    return fallback;
  }
};
