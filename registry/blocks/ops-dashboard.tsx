"use client";

import { useEffect, useState } from "react";

import { Gauge } from "@/components/ui/gauge";
import { LiquidLevel } from "@/components/ui/liquid-level";
import { NotificationStack } from "@/components/ui/notification-stack";
import { Odometer } from "@/components/ui/odometer";

const ALERTS = [
  { body: "api-eu-2 restarted after a health check.", id: "1", time: "2m", title: "Service restarted" },
  { body: "Storage on db-primary passed 70%.", id: "2", time: "18m", title: "Storage warning" },
  { body: "Deploy 4f2a91c finished in 41s.", id: "3", time: "1h", title: "Deploy finished" },
];

const clamp = (value: number) => Math.min(98, Math.max(12, value));

export default function OpsDashboard() {
  const [cpu, setCpu] = useState(62);
  const [requests, setRequests] = useState(1_284_300);

  useEffect(() => {
    const timer = setInterval(() => {
      setCpu((value) => clamp(value + (Math.random() - 0.45) * 22));
      setRequests((value) => value + Math.round(500 + Math.random() * 2500));
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:24px_24px] mx-auto w-full max-w-6xl px-6 py-20">
      <h2 className="mb-8 text-3xl font-bold tracking-tight"><span className="mr-3 inline-block size-3 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />Operations</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="bg-card flex flex-col items-center gap-2 rounded-3xl border p-5 shadow-sm">
          <p className="self-start text-sm font-medium">CPU</p>
          <Gauge label="Average load" value={cpu} />
        </div>
        <div className="bg-card flex flex-col items-center gap-4 rounded-3xl border p-5 shadow-sm">
          <p className="self-start text-sm font-medium">Storage</p>
          <LiquidLevel label="Used" size={150} value={72} />
        </div>
        <div className="bg-card flex flex-col justify-between gap-6 rounded-3xl border p-5 shadow-sm">
          <p className="text-sm font-medium">Requests today</p>
          <Odometer className="text-4xl font-bold tracking-tight" format={{ maximumFractionDigits: 0 }} value={requests} />
          <p className="text-muted-foreground text-sm">Updated every few seconds</p>
        </div>
        <div className="bg-card rounded-3xl border p-5 shadow-sm lg:col-span-3">
          <p className="mb-4 text-sm font-medium">Alerts</p>
          <NotificationStack className="max-w-none" defaultItems={ALERTS} />
        </div>
      </div>
    </section>
  );
}
