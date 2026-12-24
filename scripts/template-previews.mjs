// Run from the project root with bun scripts/template-previews.mjs.
import fs from "node:fs";
import { createRequire } from "node:module";
import { build as bundle } from "bun";
const root = process.cwd(),
  require = createRequire(root + "/package.json");
const { compile } = createRequire(require.resolve("@tailwindcss/turbopack"))("@tailwindcss/node");
const read = (p) => fs.readFileSync(p, "utf8");
const rules = (obj) =>
  Object.entries(obj)
    .map(([k, v]) => (typeof v === "object" ? k + "{" + rules(v) + "}" : k + ":" + v + ";"))
    .join("\n");
for (const t of require("./registry/templates/meta.json")) {
  const id = t.dir,
    dir = "registry/templates/" + id,
    out = "public/previews/" + id;
  const layout = read(dir + "/layout.tsx");
  const entry = dir + "/preview-" + process.pid + ".jsx";
  fs.writeFileSync(
    entry,
    'import { createRoot } from "react-dom/client";import Page from "./page";createRoot(document.getElementById("preview")).render(<Page/>);',
    { flag: "wx" },
  );
  try {
    const build = await bundle({
      entrypoints: [entry],
      target: "browser",
      minify: true,
      define: { "process.env.NODE_ENV": '"production"', "process.env.NEXT_PUBLIC_BASE_PATH": '""' },
    });
    if (!build.success) throw build.logs;
    fs.writeFileSync(out + "/preview.js", await build.outputs[0].text());
  } finally {
    fs.unlinkSync(entry);
  }
  const { css, cssVars } = require("./" + dir + "/styles.json");
  const colors = Object.fromEntries(
    Object.keys(css[":root"]).map((k) => ["--color-" + k.slice(2), "var(" + k + ")"]),
  );
  const theme = { ...colors, ...Object.fromEntries(Object.entries(cssVars.theme).map(([k, v]) => ["--" + k, v])) };
  const compiler = await compile(
    '@import "tailwindcss" source(none);@custom-variant dark (&:is(.dark *));@theme inline {' + rules(theme) + "}",
    { base: root, onDependency: () => {} },
  );
  const files = t.files.map((f) => dir + "/" + f.path);
  for (const dep of t.registryDependencies ?? [])
    for (const kind of ["blocks", "flick"])
      if (fs.existsSync("registry/" + kind + "/" + dep + ".tsx"))
        files.push("registry/" + kind + "/" + dep + ".tsx");
  // Include utility classes from the template and its Flick UI dependencies.
  const classes = files.flatMap((file) => read(file).split(/[\s"'`<>${}]+/));
  // Reuse the exported Next font faces so preview builds also work offline.
  const fonts = fs
    .globSync(out + "/_next/static/chunks/*.css")
    .map(read)
    .join("");
  const fontCSS =
    fonts
      .match(/@font-face\{[^}]+\}/g)
      .join("")
      .replaceAll("../media/", "./_next/static/media/") +
    fonts
      .match(/\.[\w-]+_variable\{--font-[^}]+\}/g)
      .join("")
      .replace(/\.[\w-]+_variable/g, ":root");
  fs.writeFileSync(out + "/preview.css", fontCSS + compiler.build(classes) + rules(css));
  fs.writeFileSync(
    out + "/index.html",
    `<!doctype html><html lang="en" class="antialiased"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t.title}</title><script>${layout.match(/const themeScript = `([^`]+)/)[1]}</script><link rel="stylesheet" href="./preview.css"></head><body><div id="preview"></div><script type="module" src="./preview.js"></script></body></html>`,
  );
  console.log(id, fs.statSync(out + "/preview.js").size);
}
