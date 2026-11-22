"use client";

import { useState } from "react";

import { ScratchCard } from "@/registry/flick/scratch-card";
import { toast } from "@/registry/flick/toast";

export const ScratchDemo = () => {
  const [round, setRound] = useState(0);

  return (
    <div className="flex flex-col items-center gap-4">
      <ScratchCard
        key={round}
        onReveal={() => toast.success("You won a free month", { duration: 2500 })}
      >
        <p className="text-2xl font-bold">1 month free</p>
        <p className="text-muted-foreground mt-1 text-sm">Code FLICK-2580</p>
      </ScratchCard>
      <button
        className="bg-card hover:bg-accent h-9 cursor-pointer rounded-lg border px-3.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500"
        onClick={() => setRound((value) => value + 1)}
        type="button"
      >
        New card
      </button>
    </div>
  );
};
