import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BuilderShell } from "@/components/site/builder/shell";
import { BUILDER_ENABLED } from "@/lib/flags";

export const metadata: Metadata = {
  description: "Pick a template, set your accent, surfaces and corner radius, preview it live, then export the CSS.",
  title: "Brand builder | Flick UI",
};

const BuilderPage = () => {
  if (!BUILDER_ENABLED) {
    notFound();
  }
  return (
    <main className="flex flex-1 flex-col">
      <BuilderShell />
    </main>
  );
};

export default BuilderPage;
