"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { CombinationLock } from "@/components/ui/combination-lock";
import { ReorderList } from "@/components/ui/reorder-list";

const CODE = "4096";
const KEYS = [
  { id: "prod", label: "Production API key", note: "Created 12 Oct, last used today" },
  { id: "stage", label: "Staging API key", note: "Created 3 Sep, last used 4 days ago" },
  { id: "hook", label: "Webhook secret", note: "Created 20 Aug, last used 2 hours ago" },
];

export default function VaultUnlock() {
  const [open, setOpen] = useState(false);

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#64748b26,transparent_70%)] mx-auto flex w-full max-w-3xl flex-col items-center gap-10 px-6 py-20">
      <div className="flex flex-col items-center gap-2 text-center">
        <h2 className="text-4xl font-bold tracking-tight">Vault</h2>
        <p className="text-muted-foreground">Dial the code to open it. Demo code: 4 0 9 6</p>
      </div>
      <CombinationLock code={CODE} onUnlock={() => setOpen(true)} />
      <AnimatePresence>
        {open && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="flex w-full max-w-sm flex-col gap-3"
            initial={{ opacity: 0, y: 16 }}
            transition={{ damping: 28, stiffness: 260, type: "spring" }}
          >
            <p className="text-sm font-medium">Your keys. Drag to set the order.</p>
            <ReorderList defaultItems={KEYS} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
