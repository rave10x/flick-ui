"use client";

import {
  CheckIcon,
  Code2Icon,
  Grid2X2Icon,
  RotateCcwIcon,
  CopyIcon,
  EyeIcon,
  Maximize2Icon,
  MonitorIcon,
  SmartphoneIcon,
  SparklesIcon,
  TabletIcon,
  TerminalIcon,
  XIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Viewport = "desktop" | "tablet" | "mobile";

const VIEWPORTS = [
  { icon: MonitorIcon, id: "desktop", label: "Desktop (full width)", width: "100%" },
  { icon: TabletIcon, id: "tablet", label: "Tablet (768px)", width: "768px" },
  { icon: SmartphoneIcon, id: "mobile", label: "Mobile (375px)", width: "375px" },
] as const;

const useCopyState = (timeout = 1800) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = setTimeout(() => setCopied(false), timeout);
    return () => clearTimeout(timer);
  }, [copied, timeout]);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return { copied, copy };
};

const ViewportStage = ({
  children,
  viewport,
}: {
  children: ReactNode;
  viewport: Viewport;
}) => {
  if (viewport === "desktop") {
    return <div className="@container w-full">{children}</div>;
  }

  const isMobile = viewport === "mobile";

  return (
    <div className="bg-muted/35 flex w-full justify-center overflow-x-auto rounded-2xl border p-3 sm:p-8 [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_8%,transparent)_1px,transparent_1px)] [background-size:18px_18px]">
      <motion.div
        animate={{ width: isMobile ? 375 : 768 }}
        className={cn(
          "bg-card relative max-w-full overflow-hidden border shadow-2xl",
          isMobile
            ? "rounded-[2.25rem] border-2 border-foreground/15 p-2"
            : "rounded-2xl border-foreground/15 p-2"
        )}
        initial={false}
        transition={{ damping: 30, stiffness: 320, type: "spring" }}
      >
        {isMobile && (
          <div className="flex items-center justify-center py-1.5" aria-hidden="true">
            <span className="h-1.5 w-14 rounded-full bg-foreground/15" />
          </div>
        )}
        <div
          className={cn(
            "@container overscroll-contain overflow-x-hidden overflow-y-auto [&>.preview-stage]:min-h-full [&>.preview-stage]:rounded-none [&>.preview-stage]:border-0",
            isMobile
              ? "h-[680px] max-h-[76vh] rounded-[1.6rem] border"
              : "h-[720px] max-h-[80vh] rounded-xl border"
          )}
        >
          {children}
        </div>
        {isMobile && (
          <div className="flex items-center justify-center py-1.5" aria-hidden="true">
            <span className="h-1 w-24 rounded-full bg-foreground/20" />
          </div>
        )}
      </motion.div>
    </div>
  );
};

export const PreviewTabs = ({
  code,
  componentTools = false,
  installCommand,
  preview,
  promptText,
  title,
}: {
  code: ReactNode;
  componentTools?: boolean;
  installCommand?: string;
  preview: ReactNode;
  promptText?: string;
  title?: string;
}) => {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [fullscreen, setFullscreen] = useState(false);
  const [plain, setPlain] = useState(false);
  const [revision, setRevision] = useState(0);
  const id = useId();
  const cliCopy = useCopyState();
  const promptCopy = useCopyState();

  useEffect(() => {
    if (!fullscreen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFullscreen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreen]);

  const tools = componentTools && (
    <div className="bg-card inline-flex rounded-xl border p-0.5">
      <button
        type="button"
        aria-label="Show preview background"
        aria-pressed={!plain}
        title={plain ? "Show preview background" : "Use plain background"}
        className="text-muted-foreground aria-pressed:text-primary hover:bg-accent grid size-8 cursor-pointer place-items-center rounded-lg active:scale-95"
        onClick={() => setPlain(value => !value)}
      >
        <Grid2X2Icon className="size-4" />
      </button>
      <button
        type="button"
        aria-label="Restart demo"
        title="Restart demo"
        className="text-muted-foreground hover:bg-accent grid size-8 cursor-pointer place-items-center rounded-lg active:scale-95"
        onClick={() => setRevision(value => value + 1)}
      >
        <RotateCcwIcon className="size-4" />
      </button>
    </div>
  );

  return (
    <div className="flex flex-col gap-3" data-plain={plain}>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="bg-muted/80 inline-flex w-fit gap-1 rounded-xl border p-1"
            role="tablist"
          >
            {(
              [
                { icon: EyeIcon, id: "preview", label: "Preview" },
                { icon: Code2Icon, id: "code", label: "Code" },
              ] as const
            ).map(({ icon: Icon, id: name, label }) => (
              <button
                aria-selected={tab === name}
                className={cn(
                  "relative inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500",
                  tab === name
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
                key={name}
                onClick={() => setTab(name)}
                role="tab"
                type="button"
              >
                {tab === name && (
                  <motion.span
                    className="bg-background absolute inset-0 rounded-lg shadow-sm ring-1 ring-black/5 dark:ring-white/10"
                    layoutId={`${id}-pill`}
                    transition={{ damping: 34, stiffness: 420, type: "spring" }}
                  />
                )}
                <Icon className="relative size-3.5" />
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>

          {tab === "preview" && tools}
          {/* Responsive viewport switcher (Desktop / Tablet / Mobile) */}
          {tab === "preview" && (
            <div
              aria-label="Preview viewport"
              className="bg-muted/80 hidden gap-0.5 rounded-xl border p-1 sm:inline-flex"
              role="tablist"
            >
              {VIEWPORTS.map((item) => {
                const Icon = item.icon;
                const active = viewport === item.id;
                return (
                  <button
                    aria-label={item.label}
                    aria-selected={active}
                    className={cn(
                      "relative grid size-7 cursor-pointer place-items-center rounded-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                      active
                        ? "bg-background text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                    key={item.id}
                    onClick={() => setViewport(item.id)}
                    role="tab"
                    title={item.label}
                    type="button"
                  >
                    <Icon className="size-3.5" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {installCommand && (
            <button
              className="bg-card hover:bg-accent text-muted-foreground hover:text-foreground inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 font-mono text-xs transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              onClick={() => cliCopy.copy(installCommand)}
              title={installCommand}
              type="button"
            >
              <TerminalIcon className="size-3.5" />
              <span className="hidden sm:inline">Copy CLI</span>
              {cliCopy.copied ? (
                <CheckIcon className="size-3.5 text-emerald-500" />
              ) : (
                <CopyIcon className="size-3 text-muted-foreground/80" />
              )}
            </button>
          )}

          {promptText && (
            <button
              className="bg-card hover:bg-accent text-muted-foreground hover:text-foreground inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              onClick={() => promptCopy.copy(promptText)}
              title="Copy AI prompt for this component"
              type="button"
            >
              <SparklesIcon className="size-3.5 text-blue-500" />
              <span>{promptCopy.copied ? "Copied prompt" : "Copy prompt"}</span>
            </button>
          )}

          <button
            aria-label="Open fullscreen preview"
            className="bg-card hover:bg-accent text-muted-foreground hover:text-foreground grid size-8 cursor-pointer place-items-center rounded-lg border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            onClick={() => setFullscreen(true)}
            title="Fullscreen preview"
            type="button"
          >
            <Maximize2Icon className="size-3.5" />
          </button>
        </div>
      </div>

      <div hidden={tab !== "preview"} role="tabpanel">
        <ViewportStage key={revision} viewport={viewport}>{preview}</ViewportStage>
      </div>
      <div hidden={tab !== "code"} role="tabpanel">
        {code}
      </div>

      <AnimatePresence>
        {fullscreen && (
          <motion.div
            animate={{ opacity: 1 }}
            aria-label={title ? `${title} fullscreen preview` : "Fullscreen preview"}
            aria-modal="true"
            className="bg-background/95 fixed inset-0 z-50 flex flex-col backdrop-blur-sm"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            role="dialog"
            transition={{ duration: 0.16 }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="size-2 rounded-full bg-blue-500" />
                <span className="text-sm font-semibold tracking-tight">
                  {title ?? "Component Preview"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {tools}
                <div
                  aria-label="Fullscreen preview viewport"
                  className="bg-muted/80 hidden gap-0.5 rounded-xl border p-1 sm:inline-flex"
                  role="tablist"
                >
                  {VIEWPORTS.map((item) => {
                    const Icon = item.icon;
                    const active = viewport === item.id;
                    return (
                      <button
                        aria-label={item.label}
                        aria-selected={active}
                        className={cn(
                          "grid size-7 cursor-pointer place-items-center rounded-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                          active
                            ? "bg-background text-foreground shadow-xs"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                        key={item.id}
                        onClick={() => setViewport(item.id)}
                        role="tab"
                        title={item.label}
                        type="button"
                      >
                        <Icon className="size-3.5" />
                      </button>
                    );
                  })}
                </div>
                <button
                  aria-label="Close fullscreen preview"
                  className="bg-card hover:bg-accent text-foreground inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  onClick={() => setFullscreen(false)}
                  type="button"
                >
                  <XIcon className="size-3.5" />
                  Esc
                </button>
              </div>
            </div>
            <div className="flex flex-1 items-center justify-center overflow-auto p-4 sm:p-10">
              <div className="w-full max-w-6xl">
                <ViewportStage key={revision} viewport={viewport}>{preview}</ViewportStage>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
