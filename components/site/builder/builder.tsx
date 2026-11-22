"use client";

import { LinkIcon, MonitorIcon, MoonIcon, SmartphoneIcon, SunIcon, TabletIcon } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";

import { CopyButton } from "@/components/site/copy-button";
import { InstallCommand } from "@/components/site/home/install-command";
import {
  ACCENTS,
  type BuilderConfig,
  buildCss,
  DEFAULT_RADIUS,
  decodeConfig,
  encodeConfig,
  type Mode,
  NEUTRALS,
  type NeutralId,
  normalizeHex,
  tokensFor,
} from "@/lib/builder";
import { REGISTRY_URL } from "@/lib/registry";
import { templates } from "@/lib/templates";

const DEVICES = [
  { icon: MonitorIcon, id: "desktop", label: "Desktop", width: "100%" },
  { icon: TabletIcon, id: "tablet", label: "Tablet", width: "820px" },
  { icon: SmartphoneIcon, id: "mobile", label: "Mobile", width: "390px" },
] as const;

const FALLBACK: BuilderConfig = { accent: "#1f5fff", mode: "light", neutral: "default", radius: null, template: "fathom" };

const noopSubscribe = () => () => {};

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="text-muted-foreground mb-2.5 font-mono text-[11px] tracking-[0.16em] uppercase">{children}</p>
);

const BuilderInner = () => {
  const [config, setConfig] = useState<BuilderConfig>(() => {
    const raw = new URLSearchParams(window.location.hash.slice(1)).get("c");
    return raw ? decodeConfig(raw, FALLBACK) : FALLBACK;
  });
  const [device, setDevice] = useState<(typeof DEVICES)[number]["id"]>("desktop");
  const [hex, setHex] = useState(config.accent);
  const [shared, setShared] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const applied = useRef<string[]>([]);

  const template = templates.find((item) => item.id === config.template) ?? templates[0];

  /** Push the config into the preview document (same origin, so we can write to it directly). */
  const apply = useCallback((next: BuilderConfig) => {
    const doc = frame.current?.contentDocument;
    if (!doc) {
      return;
    }
    const root = doc.documentElement;
    root.classList.toggle("dark", next.mode === "dark");
    for (const key of applied.current) {
      root.style.removeProperty(key);
    }
    const tokens = tokensFor(next, next.mode);
    for (const [key, value] of Object.entries(tokens)) {
      root.style.setProperty(key, value);
    }
    applied.current = Object.keys(tokens);
  }, []);

  const update = (patch: Partial<BuilderConfig>) => {
    const next = { ...config, ...patch };
    setConfig(next);
    apply(next);
    window.history.replaceState(null, "", `#c=${encodeConfig(next)}`);
  };

  const pickAccent = (value: string) => {
    setHex(value);
    update({ accent: value });
  };

  const onHexInput = (value: string) => {
    setHex(value);
    const ok = normalizeHex(value);
    if (ok) {
      update({ accent: ok });
    }
  };

  const css = buildCss(config, template.name);
  const radius = config.radius ?? DEFAULT_RADIUS;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/builder#c=${encodeConfig(config)}`);
      setShared(true);
      setTimeout(() => setShared(false), 1800);
    } catch {
      setShared(false);
    }
  };

  const width = DEVICES.find((item) => item.id === device)?.width ?? "100%";

  return (
    <div className="grid flex-1 lg:h-[calc(100vh-7rem)] lg:grid-cols-[380px_minmax(0,1fr)]">
      {/* ---------- controls ---------- */}
      <aside className="order-2 flex min-w-0 flex-col gap-7 border-t p-5 lg:order-1 lg:overflow-y-auto lg:border-t-0 lg:border-r">
        <div>
          <Label>Template</Label>
          <div className="grid grid-cols-2 gap-2">
            {templates.map((item) => (
              <button
                aria-pressed={config.template === item.id}
                className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left text-sm transition-colors ${
                  config.template === item.id ? "border-foreground bg-card shadow-sm" : "hover:bg-accent"
                }`}
                key={item.id}
                onClick={() => {
                  applied.current = [];
                  update({ template: item.id });
                }}
                type="button"
              >
                <b className="block font-semibold">{item.name}</b>
                <span className="text-muted-foreground text-xs">{item.kind}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <Label>Accent</Label>
          <div className="flex flex-wrap gap-2">
            {ACCENTS.map((item) => (
              <button
                aria-label={item.label}
                aria-pressed={config.accent === item.hex}
                className={`size-8 cursor-pointer rounded-full ring-offset-2 ring-offset-[var(--background)] transition-transform hover:scale-110 ${
                  config.accent === item.hex ? "ring-foreground ring-2" : ""
                }`}
                key={item.hex}
                onClick={() => pickAccent(item.hex)}
                style={{ background: item.hex }}
                title={item.label}
                type="button"
              />
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <input
              aria-label="Pick a custom colour"
              className="size-9 shrink-0 cursor-pointer rounded-lg border bg-transparent p-0.5"
              onChange={(event) => pickAccent(event.target.value)}
              type="color"
              value={config.accent}
            />
            <input
              aria-label="Accent hex value"
              className="bg-card h-9 w-full min-w-0 rounded-lg border px-3 font-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onChange={(event) => onHexInput(event.target.value)}
              spellCheck={false}
              value={hex}
            />
          </div>
          <p className="text-muted-foreground mt-2 text-xs">Dark mode gets a brighter sibling automatically, and button text picks black or white for contrast.</p>
        </div>

        <div>
          <Label>Surfaces</Label>
          <div className="grid grid-cols-4 gap-2">
            {(Object.keys(NEUTRALS) as NeutralId[]).map((id) => {
              const swatch = NEUTRALS[id][config.mode];
              const bg = "--background" in swatch ? swatch["--background"] : null;
              const fg = "--foreground" in swatch ? swatch["--foreground"] : null;
              return (
                <button
                  aria-pressed={config.neutral === id}
                  className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border p-2 text-xs transition-colors ${
                    config.neutral === id ? "border-foreground bg-card shadow-sm" : "hover:bg-accent"
                  }`}
                  key={id}
                  onClick={() => update({ neutral: id })}
                  type="button"
                >
                  <span
                    className="grid h-8 w-full place-items-center rounded-md border text-[10px] font-bold"
                    style={bg ? { background: bg, color: fg ?? undefined } : undefined}
                  >
                    Aa
                  </span>
                  {NEUTRALS[id].label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <Label>Corner radius</Label>
            <span className="text-muted-foreground mb-2.5 font-mono text-xs">{config.radius === null ? "default" : `${radius}px`}</span>
          </div>
          <input
            aria-label="Corner radius"
            className="accent-foreground w-full cursor-pointer"
            max={28}
            min={0}
            onChange={(event) => update({ radius: Number(event.target.value) })}
            type="range"
            value={radius}
          />
          <div className="text-muted-foreground mt-1 flex justify-between text-[11px]">
            <span>Sharp</span>
            <span>Soft</span>
          </div>
        </div>

        <div>
          <Label>Export</Label>
          <ol className="text-muted-foreground mb-3 list-decimal space-y-1 pl-4 text-sm">
            <li>Install the template.</li>
            <li>Paste this CSS at the end of your globals.css.</li>
          </ol>
          <InstallCommand url={`${REGISTRY_URL}/r/${template.slug}.json`} />
          <div className="bg-card relative mt-3 overflow-hidden rounded-xl border">
            <div className="absolute top-1.5 right-1.5">
              <CopyButton value={css} />
            </div>
            <pre className="max-h-64 overflow-auto p-4 pr-12 font-mono text-[12px] leading-relaxed">{css}</pre>
          </div>
          <button
            className="hover:bg-accent mt-3 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-colors"
            onClick={copyLink}
            type="button"
          >
            <LinkIcon className="size-4" />
            {shared ? "Link copied" : "Copy share link"}
          </button>
        </div>
      </aside>

      {/* ---------- preview ---------- */}
      <section className="order-1 flex min-w-0 flex-col lg:order-2">
        <div className="flex items-center justify-between gap-3 border-b px-4 py-2.5">
          <div className="bg-muted flex rounded-xl border p-1" role="group" aria-label="Mode">
            {(["light", "dark"] as Mode[]).map((mode) => (
              <button
                aria-pressed={config.mode === mode}
                className={`flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-sm transition-colors ${
                  config.mode === mode ? "bg-card font-medium shadow-sm" : "text-muted-foreground"
                }`}
                key={mode}
                onClick={() => update({ mode })}
                type="button"
              >
                {mode === "light" ? <SunIcon className="size-3.5" /> : <MoonIcon className="size-3.5" />}
                {mode === "light" ? "Light" : "Dark"}
              </button>
            ))}
          </div>
          <div className="bg-muted hidden rounded-xl border p-1 sm:flex" role="tablist">
            {DEVICES.map((item) => (
              <button
                aria-label={item.label}
                aria-selected={device === item.id}
                className={`grid h-8 w-10 cursor-pointer place-items-center rounded-lg ${device === item.id ? "bg-card shadow-sm" : "text-muted-foreground"}`}
                key={item.id}
                onClick={() => setDevice(item.id)}
                role="tab"
                type="button"
              >
                <item.icon className="size-4" />
              </button>
            ))}
          </div>
        </div>
        <div className="bg-muted/50 flex min-h-[70vh] flex-1 justify-center px-3 py-5 [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_10%,transparent)_1px,transparent_1px)] [background-size:20px_20px] sm:px-6 lg:min-h-0">
          <motion.div
            animate={{ width }}
            className="bg-background relative h-full min-h-[70vh] max-w-full overflow-hidden rounded-2xl border shadow-[0_40px_100px_-40px_rgb(0_0_0/0.5)] lg:min-h-0"
            initial={false}
            transition={{ damping: 34, stiffness: 240, type: "spring" }}
          >
            <iframe
              className="size-full border-0"
              key={template.id}
              onLoad={() => apply(config)}
              ref={frame}
              src={template.previewUrl}
              title={`${template.name} live preview`}
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

/** Render only on the client so the initial state can read the share link in the URL. */
export const Builder = () => {
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  return mounted ? (
    <BuilderInner />
  ) : (
    <div className="text-muted-foreground grid flex-1 place-items-center text-sm">Loading builder…</div>
  );
};
