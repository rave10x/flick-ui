"use client";

import { toast } from "@/registry/flick/toast";

const ACTIONS = [
  {
    label: "Default",
    run: () => toast({ description: "Your draft was autosaved.", title: "Saved" }),
  },
  {
    label: "Success",
    run: () =>
      toast.success("Payment received", { description: "$1,240.00 from Acme Inc." }),
  },
  {
    label: "Error",
    run: () =>
      toast.error("Upload failed", { description: "The file is larger than 10 MB." }),
  },
];

export const ToastDemo = () => (
  <div className="flex flex-wrap justify-center gap-2">
    {ACTIONS.map((action) => (
      <button
        className="bg-secondary text-secondary-foreground hover:bg-accent h-10 cursor-pointer rounded-xl px-4 text-sm font-medium outline-none transition-all active:scale-95 focus-visible:ring-2 focus-visible:ring-ring"
        key={action.label}
        onClick={action.run}
        type="button"
      >
        {action.label}
      </button>
    ))}
  </div>
);
