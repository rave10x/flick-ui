"use client";

import {
  CheckIcon,
  Code2Icon,
  CopyIcon,
  EyeIcon,
  Maximize2Icon,
  SparklesIcon,
  TerminalIcon,
  XIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useState } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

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

export const PreviewTabs = ({
  code,
  installCommand,
  preview,
  promptText,
  title,
}: {
  code: ReactNode;
  installCommand?: string;
  preview: ReactNode;
  promptText?: string;
  title?: string;
}) => {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [fullscreen, setFullscreen] = useState(false);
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

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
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
        {preview}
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
            <div className="flex items-center justify-between border-b px-6 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="size-2 rounded-full bg-blue-500" />
                <span className="text-sm font-semibold tracking-tight">
                  {title ?? "Component Preview"}
                </span>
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
            <div className="flex flex-1 items-center justify-center overflow-auto p-6 sm:p-10">
              <div className="w-full max-w-5xl">{preview}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
