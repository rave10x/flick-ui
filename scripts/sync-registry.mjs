// Generates registry.json from registry/meta.json (components) and registry/blocks/meta.json (blocks).
import { readFileSync, writeFileSync } from "node:fs";

const base =
  process.env.NEXT_PUBLIC_REGISTRY_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3001");
const components = JSON.parse(readFileSync("registry/meta.json", "utf8"));
const blocks = JSON.parse(readFileSync("registry/blocks/meta.json", "utf8"));

const templates = JSON.parse(readFileSync("registry/templates/meta.json", "utf8"));

const items = [
  ...components.map((c) => ({
    categories: [c.category],
    dependencies: c.dependencies,
    description: c.description,
    files: [{ path: `registry/flick/${c.slug}.tsx`, type: "registry:ui" }],
    name: c.slug,
    title: c.title,
    type: "registry:ui",
  })),
  ...blocks.map((b) => ({
    categories: ["Blocks"],
    dependencies: b.dependencies,
    description: b.description,
    ...(b.devDependencies ? { devDependencies: b.devDependencies } : {}),
    files: [
      {
        path: `registry/blocks/${b.slug}.tsx`,
        target: `components/blocks/${b.slug}.tsx`,
        type: "registry:component",
      },
    ],
    name: b.slug,
    registryDependencies: b.components.map((slug) => `${base}/r/${slug}.json`),
    title: b.title,
    type: "registry:block",
  })),
  ...templates.map((t) => ({
    categories: ["Templates"],
    ...JSON.parse(readFileSync(`registry/templates/${t.dir}/styles.json`, "utf8")),
    dependencies: t.dependencies,
    description: t.description,
    files: t.files.map((f) => ({ ...f, path: `registry/templates/${t.dir}/${f.path}` })),
    name: t.slug,
    ...(t.registryDependencies ? { registryDependencies: t.registryDependencies.map((slug) => `${base}/r/${slug}.json`) } : {}),
    title: t.title,
    type: "registry:block",
  })),
];

writeFileSync(
  "registry.json",
  JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      homepage: base,
      items,
      name: "flick-ui",
    },
    null,
    2
  )
);
console.log(`Wrote registry.json (${components.length} components, ${blocks.length} blocks, ${templates.length} templates)`);
