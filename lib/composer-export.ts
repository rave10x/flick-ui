import { readFile } from "node:fs/promises";
import path from "node:path";

import { normalizeHex } from "@/lib/builder";
import {
  COMPOSE_NEUTRALS,
  composeTokens,
  DEFAULT_LOOK,
  type Look,
  META,
  propsFor,
  type SectionInstance,
  type SectionType,
  type SiteDoc,
  fontOf,
} from "@/lib/composer";
import type { SitePayload } from "@/lib/composer-codec";

const TYPES = Object.keys(META) as SectionType[];
const COMPONENT: Record<SectionType, string> = {
  cta: "Cta",
  faq: "Faq",
  features: "Features",
  footer: "Footer",
  hero: "Hero",
  logos: "Logos",
  nav: "Nav",
  pricing: "Pricing",
  stats: "Stats",
  testimonials: "Testimonials",
};

const str = (value: unknown, fallback = "") => (typeof value === "string" ? value.slice(0, 4000) : fallback);

/** Clamp anything that came from a URL into a shape we are happy to turn into source code. */
export const sanitize = (input: unknown): SitePayload | null => {
  if (!input || typeof input !== "object") {
    return null;
  }
  const raw = input as { doc?: Partial<SiteDoc>; look?: Partial<Look> };
  const sections: SectionInstance[] = [];
  for (const section of (raw.doc?.sections ?? []).slice(0, 30)) {
    if (!section || !TYPES.includes(section.type)) {
      continue;
    }
    const variants = META[section.type].variants?.map((v) => v.id);
    sections.push({
      key: str(section.key, `${section.type}-${sections.length}`).replace(/[^a-z0-9-]/gi, "").slice(0, 40) || `${section.type}-${sections.length}`,
      props: section.props && typeof section.props === "object" ? section.props : {},
      type: section.type,
      variant: variants?.includes(section.variant ?? "") ? section.variant : variants?.[0],
    });
  }
  if (!sections.length) {
    return null;
  }
  const look: Look = {
    accent: normalizeHex(str(raw.look?.accent)) ?? DEFAULT_LOOK.accent,
    font: fontOf(str(raw.look?.font)).id,
    mode: raw.look?.mode === "dark" ? "dark" : "light",
    neutral: str(raw.look?.neutral) in COMPOSE_NEUTRALS ? str(raw.look?.neutral) : DEFAULT_LOOK.neutral,
    radius: Math.max(0, Math.min(32, Number(raw.look?.radius) || 0)),
  };
  return { doc: { email: str(raw.doc?.email, "hello@example.com").slice(0, 200), name: str(raw.doc?.name, "My site").slice(0, 80), sections }, look };
};

const sourceOf = (file: string) => readFile(path.join(process.cwd(), "registry", "composer", file), "utf8");

const json = (value: unknown) => JSON.stringify(value, null, 2);

export const buildSite = async ({ doc, look }: SitePayload) => {
  // Unique, readable variable names: hero, features, features2 ...
  const seen: Record<string, number> = {};
  const named = doc.sections.map((section) => {
    seen[section.type] = (seen[section.type] ?? 0) + 1;
    return { name: seen[section.type] > 1 ? `${section.type}${seen[section.type]}` : section.type, section };
  });

  const used = [...new Set(doc.sections.map((section) => section.type))];
  const typeName = (type: SectionType) => `${COMPONENT[type]}Props`;

  const siteTs = [
    "// All the words and images on your site live here. Edit this file and the page follows.",
    ...used.map((type) => `import type { ${typeName(type)} } from "./${type}";`),
    "",
    ...named.map(({ name, section }) => `export const ${name}: ${typeName(section.type)} = ${json(propsFor(doc, section))};\n`),
  ].join("\n");

  const pageTsx = [
    ...used.map((type) => `import { ${COMPONENT[type]} } from "@/components/flick-site/${type}";`),
    `import { ${named.map((item) => item.name).join(", ")} } from "@/components/flick-site/site";`,
    "",
    "export default function Home() {",
    "  return (",
    "    <main>",
    ...named.map(({ name, section }) => `      <${COMPONENT[section.type]} {...${name}} />`),
    "    </main>",
    "  );",
    "}",
    "",
  ].join("\n");

  const heading = fontOf(look.font).heading;
  const body = fontOf(look.font).body;
  const nextFonts = [...new Set([heading.next, body.next])];
  const hero = doc.sections.find((section) => section.type === "hero");
  const layoutTsx = [
    'import type { Metadata } from "next";',
    `import { ${nextFonts.join(", ")} } from "next/font/google";`,
    'import "./globals.css";',
    "",
    `const heading = ${heading.next}({ subsets: ["latin"], variable: "--font-fl-heading" });`,
    `const body = ${body.next}({ subsets: ["latin"], variable: "--font-fl-body" });`,
    "",
    "export const metadata: Metadata = {",
    `  title: ${JSON.stringify(doc.name)},`,
    `  description: ${JSON.stringify(str(hero?.props.sub, doc.name))},`,
    "};",
    "",
    "export default function RootLayout({ children }: { children: React.ReactNode }) {",
    "  return (",
    "    <html",
    '      lang="en"',
    `      className={\`\${heading.variable} \${body.variable}${look.mode === "dark" ? " dark" : ""}\`}`,
    "      suppressHydrationWarning",
    "    >",
    '      <body className="bg-background text-foreground min-h-screen antialiased [font-family:var(--fl-body)]">{children}</body>',
    "    </html>",
    "  );",
    "}",
    "",
  ].join("\n");

  const light = composeTokens(look, "light");
  const dark = composeTokens(look, "dark");
  delete dark["--radius"];

  const files = [
    { content: pageTsx, target: "app/page.tsx", type: "registry:page" },
    { content: layoutTsx, target: "app/layout.tsx", type: "registry:file" },
    { content: siteTs, target: "components/flick-site/site.ts", type: "registry:component" },
    { content: await sourceOf("ui.tsx"), target: "components/flick-site/ui.tsx", type: "registry:component" },
    ...(await Promise.all(used.map(async (type) => ({ content: await sourceOf(`${type}.tsx`), target: `components/flick-site/${type}.tsx`, type: "registry:component" })))),
  ].map((file) => ({ ...file, path: `custom/${file.target}` }));

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    categories: ["site"],
    css: {
      ":root": {
        ...light,
        "--fl-body": "var(--font-fl-body), ui-sans-serif, system-ui, sans-serif",
        "--fl-heading": "var(--font-fl-heading), ui-sans-serif, system-ui, sans-serif",
      },
      ".dark": dark,
      body: { "font-family": "var(--fl-body)" },
      html: { "scroll-behavior": "smooth" },
    },
    cssVars: {
      theme: {
        "color-background": "var(--background)",
        "color-border": "var(--border)",
        "color-brand": "var(--brand)",
        "color-brand-ink": "var(--brand-ink)",
        "color-card": "var(--card)",
        "color-foreground": "var(--foreground)",
        "color-muted-foreground": "var(--muted-foreground)",
        "color-surface": "var(--surface)",
        "radius-2xl": "calc(var(--radius) * 1.8)",
        "radius-3xl": "calc(var(--radius) * 2.2)",
        "radius-lg": "var(--radius)",
        "radius-md": "calc(var(--radius) * 0.8)",
        "radius-sm": "calc(var(--radius) * 0.6)",
        "radius-xl": "calc(var(--radius) * 1.4)",
      },
    },
    dependencies: ["motion"],
    description: "A site composed in the Flick UI builder.",
    files,
    name: "my-site",
    title: doc.name,
    type: "registry:block",
  };
};
