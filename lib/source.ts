import { readFile } from "node:fs/promises";
import path from "node:path";

/** Reads a component's source file. Cached so the page can prerender (Cache Components). */
export const getSource = async (slug: string) => {
  "use cache";
  return readFile(
    path.join(process.cwd(), "registry", "flick", `${slug}.tsx`),
    "utf8"
  );
};

export const getBlockSource = async (slug: string) => {
  "use cache";
  return readFile(
    path.join(process.cwd(), "registry", "blocks", `${slug}.tsx`),
    "utf8"
  );
};
