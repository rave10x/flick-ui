import { buildSocialMetadata } from "@/lib/og/metadata";
import { notFound } from "next/navigation";

import { BuilderShell } from "@/components/site/builder/shell";
import { BUILDER_ENABLED } from "@/lib/flags";

export const metadata = buildSocialMetadata(
  "Brand builder | Flick UI",
  "Pick a template, set your accent, surfaces and corner radius, preview it live, then export the CSS.",
  "/builder"
);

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
