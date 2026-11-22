"use client";

import { ExternalLinkIcon, MonitorIcon, SmartphoneIcon, TabletIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const DEVICES = [
  { icon: MonitorIcon, id: "desktop", label: "Desktop", width: "100%" },
  { icon: TabletIcon, id: "tablet", label: "Tablet", width: "820px" },
  { icon: SmartphoneIcon, id: "mobile", label: "Mobile", width: "390px" },
] as const;

type DeviceId = (typeof DEVICES)[number]["id"];

export const TemplateViewer = ({ name, url }: { name: string; url: string }) => {
  const [device, setDevice] = useState<DeviceId>("desktop");
  const width = DEVICES.find((item) => item.id === device)?.width ?? "100%";

  return (
    <div className="flex flex-col">
      <div className="bg-background/80 sticky top-16 z-30 flex items-center justify-between gap-3 border-b px-4 py-2.5 backdrop-blur-xl">
        <p className="hidden items-center gap-2 text-sm font-medium sm:flex">
          <span className="size-2 rounded-full bg-emerald-500" />
          Live preview · {name}
        </p>
        <div className="bg-muted relative flex rounded-xl border p-1" role="tablist">
          {DEVICES.map((item) => (
            <button
              aria-label={item.label}
              aria-selected={device === item.id}
              className="relative grid h-8 w-11 cursor-pointer place-items-center rounded-lg"
              key={item.id}
              onClick={() => setDevice(item.id)}
              role="tab"
              type="button"
            >
              {device === item.id && (
                <motion.span
                  className="bg-card absolute inset-0 rounded-lg border shadow-sm"
                  layoutId="device-pill"
                  transition={{ damping: 32, stiffness: 420, type: "spring" }}
                />
              )}
              <item.icon className={`relative size-4 ${device === item.id ? "text-foreground" : "text-muted-foreground"}`} />
            </button>
          ))}
        </div>
        <a
          className="bg-card hover:bg-accent inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors"
          href={url}
          rel="noreferrer"
          target="_blank"
        >
          Open in new tab
          <ExternalLinkIcon className="size-3.5" />
        </a>
      </div>

      <div className="bg-muted/50 flex justify-center px-3 py-6 [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_10%,transparent)_1px,transparent_1px)] [background-size:20px_20px] sm:px-8">
        <motion.div
          animate={{ width }}
          className="bg-background relative h-[calc(100vh-10.5rem)] min-h-[560px] max-w-full overflow-hidden rounded-2xl border shadow-[0_40px_100px_-40px_rgb(0_0_0/0.5)]"
          initial={false}
          transition={{ damping: 34, stiffness: 240, type: "spring" }}
        >
          <div aria-hidden className="text-muted-foreground bg-muted/60 absolute inset-0 grid animate-pulse place-items-center text-sm">
            Loading preview…
          </div>
          <iframe
            className="relative size-full border-0"
            src={url}
            title={`${name} live preview`}
          />
        </motion.div>
      </div>
    </div>
  );
};
