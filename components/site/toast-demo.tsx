"use client";

import { toast } from "@/registry/flick/toast";

const ACTIONS = [
  { label: "Default", run: () => toast({ description: "Your draft was autosaved.", title: "Saved" }) },
  { label: "Success", run: () => toast.success("Payment received", { description: "$1,240.00 from Northwind." }) },
  { label: "Error", run: () => toast.error("Upload failed", { description: "The file is larger than 10 MB." }) },
];

export const ToastDemo = () => (
  <div className="flex flex-wrap justify-center gap-2">
    {ACTIONS.map((action) => (
      <button
        className="bg-card hover:bg-accent h-10 cursor-pointer rounded-xl border px-4 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 active:scale-95"
        key={action.label}
        onClick={action.run}
        type="button"
      >
        {action.label}
      </button>
    ))}
  </div>
);
