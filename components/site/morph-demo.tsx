"use client";

import { useState } from "react";

import { MorphStatus } from "@/registry/flick/morph-status";

const PHRASES = ["Reading your files", "Finding the patterns", "Drafting the summary", "Checking the numbers"];

export const MorphDemo = () => {
  const [done, setDone] = useState(false);
  return (
    <div className="flex min-h-56 flex-col items-center justify-center gap-8">
      <MorphStatus done={done} doneText="Report ready" interval={2200} phrases={PHRASES} />
      <button
        className="hover:bg-accent h-9 cursor-pointer rounded-lg border px-4 text-sm font-medium transition-colors"
        onClick={() => setDone((value) => !value)}
        type="button"
      >
        {done ? "Start again" : "Finish"}
      </button>
    </div>
  );
};
