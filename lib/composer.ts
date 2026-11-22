/** Data model, defaults and editor schema for the compose-your-own site builder. */
import { forDark, inkFor, type Mode } from "@/lib/builder";

export type SectionType = "cta" | "faq" | "features" | "footer" | "hero" | "logos" | "nav" | "pricing" | "stats" | "testimonials";

// section props are validated by the editor schema
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Props = Record<string, any>;

export interface SectionInstance {
  key: string;
  props: Props;
  type: SectionType;
  variant?: string;
}

export interface SiteDoc {
  email: string;
  name: string;
  sections: SectionInstance[];
}

export interface Look {
  accent: string;
  font: string;
  mode: Mode;
  neutral: string;
  radius: number;
}

/* ---------- editor schema ---------- */

export type Field =
  | { key: string; kind: "text" | "longtext" | "image" | "link" | "bool" | "strings"; label: string }
  | { fields: Field[]; key: string; kind: "list"; label: string; noun: string; titleKey: string };

export interface SectionMeta {
  blurb: string;
  fields: Field[];
  label: string;
  /** Unique at most once per page, like a nav or footer. */
  single?: boolean;
  variants?: { id: string; label: string }[];
}

const link = (key: string, label: string): Field => ({ key, kind: "link", label });
const text = (key: string, label: string): Field => ({ key, kind: "text", label });
const longtext = (key: string, label: string): Field => ({ key, kind: "longtext", label });
const image = (key: string, label: string): Field => ({ key, kind: "image", label });

export const META: Record<SectionType, SectionMeta> = {
  cta: { blurb: "A closing call to action", fields: [text("title", "Title"), longtext("sub", "Supporting line"), link("button", "Button")], label: "Call to action" },
  faq: {
    blurb: "Questions and answers",
    fields: [text("title", "Title"), { fields: [text("q", "Question"), longtext("a", "Answer")], key: "items", kind: "list", label: "Questions", noun: "question", titleKey: "q" }],
    label: "FAQ",
  },
  features: {
    blurb: "What you offer",
    fields: [
      text("eyebrow", "Small label"),
      text("title", "Title"),
      longtext("sub", "Intro"),
      { fields: [text("title", "Title"), longtext("body", "Text"), image("image", "Image")], key: "items", kind: "list", label: "Items", noun: "item", titleKey: "title" },
    ],
    label: "Features",
    variants: [
      { id: "grid", label: "Cards" },
      { id: "rows", label: "Rows" },
      { id: "bento", label: "Bento" },
    ],
  },
  footer: {
    blurb: "Links and contact details",
    fields: [
      longtext("blurb", "About line"),
      { fields: [text("title", "Heading"), { fields: [text("label", "Label"), text("href", "Link")], key: "links", kind: "list", label: "Links", noun: "link", titleKey: "label" }], key: "columns", kind: "list", label: "Columns", noun: "column", titleKey: "title" },
      text("copyright", "Copyright line"),
    ],
    label: "Footer",
    single: true,
  },
  hero: {
    blurb: "The first screen",
    fields: [text("eyebrow", "Small label"), text("title", "Headline"), text("highlight", "Highlighted words"), longtext("sub", "Supporting text"), link("primary", "Main button"), link("secondary", "Second button"), image("image", "Image")],
    label: "Hero",
    variants: [
      { id: "center", label: "Centred" },
      { id: "split", label: "Split" },
      { id: "editorial", label: "Editorial" },
    ],
  },
  logos: { blurb: "Customers or press", fields: [text("title", "Caption"), { key: "items", kind: "strings", label: "Names" }], label: "Logo strip" },
  nav: {
    blurb: "Top navigation",
    fields: [{ fields: [text("label", "Label"), text("href", "Link")], key: "links", kind: "list", label: "Links", noun: "link", titleKey: "label" }, link("cta", "Button")],
    label: "Navigation",
    single: true,
    variants: [
      { id: "bar", label: "Bar" },
      { id: "pill", label: "Floating" },
    ],
  },
  pricing: {
    blurb: "Up to three plans",
    fields: [
      text("title", "Title"),
      longtext("sub", "Intro"),
      {
        fields: [text("name", "Plan name"), text("price", "Price"), text("unit", "Per"), text("blurb", "Short line"), { key: "features", kind: "strings", label: "Includes" }, link("cta", "Button"), { key: "featured", kind: "bool", label: "Highlight this plan" }],
        key: "tiers",
        kind: "list",
        label: "Plans",
        noun: "plan",
        titleKey: "name",
      },
    ],
    label: "Pricing",
  },
  stats: { blurb: "Numbers that matter", fields: [{ fields: [text("value", "Number"), text("label", "Label")], key: "items", kind: "list", label: "Stats", noun: "stat", titleKey: "label" }], label: "Stats" },
  testimonials: {
    blurb: "What customers say",
    fields: [text("title", "Title"), { fields: [longtext("quote", "Quote"), text("name", "Name"), text("role", "Role"), image("image", "Photo")], key: "items", kind: "list", label: "Quotes", noun: "quote", titleKey: "name" }],
    label: "Testimonials",
    variants: [
      { id: "cards", label: "Cards" },
      { id: "quote", label: "Featured" },
    ],
  },
};

/** Order used in the "add a section" menu. */
export const ADDABLE: SectionType[] = ["hero", "logos", "features", "stats", "testimonials", "pricing", "faq", "cta", "nav", "footer"];

/* ---------- defaults ---------- */

const u = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
export const IMAGES = {
  coffee: u("1495474472287-4d71bcdd2085"),
  desk: u("1519389950473-47ba0277781c"),
  laptop: u("1517694712202-14dd9538aa97"),
  office: u("1497366811353-6870744d04b2"),
  openOffice: u("1504384308090-c894fdcc538d"),
  team: u("1521737604893-d14cc237f11d"),
  workshop: u("1522071820081-009f0129c71c"),
};
const PEOPLE = {
  a: u("1494790108377-be9c29b29330", 200),
  b: u("1507003211169-0a1dd7228f2d", 200),
  c: u("1573496359142-b8d87734a5a2", 200),
};

export const DEFAULT_PROPS: Record<SectionType, Props> = {
  cta: { button: { href: "mailto:hello@example.com", label: "Start a project" }, sub: "Tell us what you are building. You will hear back from a person within a day.", title: "Have something worth building?" },
  faq: {
    items: [
      { a: "Small sites take two to three weeks. Larger builds take six to eight. We agree on a schedule before we start and share a live preview every few days.", q: "How long does a project take?" },
      { a: "Yes. Every site ships with the full source code and you own all of it. There is no lock-in.", q: "Do we own the code?" },
      { a: "You pay half to start and half on launch. Retainers are billed monthly.", q: "How does payment work?" },
      { a: "We stay on for 30 days after launch to fix anything we missed, then offer a simple support plan.", q: "What happens after launch?" },
    ],
    title: "Questions, answered",
  },
  features: {
    eyebrow: "What we do",
    items: [
      { body: "Clear structure, readable type and layouts that hold up on every screen size.", image: IMAGES.desk, title: "Interface design" },
      { body: "Fast, accessible builds in Next.js and TypeScript, ready for your team to extend.", image: IMAGES.laptop, title: "Front-end development" },
      { body: "Small details that make a page feel alive without slowing it down.", image: IMAGES.workshop, title: "Motion and polish" },
      { body: "Structured content, clean metadata and quick load times so people can find you.", image: IMAGES.openOffice, title: "Search and performance" },
      { body: "Hosting, updates and fixes after launch, so the site stays healthy.", image: IMAGES.office, title: "Ongoing support" },
      { body: "Plain-language documentation so your team can keep going without us.", image: IMAGES.team, title: "Handover" },
    ],
    sub: "A small team that designs and builds the whole site, so nothing gets lost between steps.",
    title: "Everything a website needs, done properly",
  },
  footer: {
    blurb: "A small studio designing and building websites for teams that care how things look and work.",
    columns: [
      { links: [{ href: "#features", label: "Services" }, { href: "#pricing", label: "Pricing" }, { href: "#faq", label: "FAQ" }], title: "Studio" },
      { links: [{ href: "#", label: "Journal" }, { href: "#", label: "Careers" }, { href: "#contact", label: "Contact" }], title: "Company" },
      { links: [{ href: "#", label: "Privacy" }, { href: "#", label: "Terms" }], title: "Legal" },
    ],
    copyright: "© 2026 Your company. All rights reserved.",
  },
  hero: {
    eyebrow: "Now booking for next quarter",
    highlight: "earn trust",
    image: IMAGES.openOffice,
    primary: { href: "#contact", label: "Start a project" },
    secondary: { href: "#features", label: "See what we do" },
    sub: "We design and build custom websites with clear hierarchy, careful motion and speed that holds up under real traffic.",
    title: "Websites that earn trust in the first scroll",
  },
  logos: { items: ["Orbital", "Lumen", "Kestrel", "Pine & Co", "Harbor", "Basalt"], title: "Trusted by teams at" },
  nav: { cta: { href: "#contact", label: "Get in touch" }, links: [{ href: "#features", label: "Services" }, { href: "#pricing", label: "Pricing" }, { href: "#faq", label: "FAQ" }] },
  pricing: {
    sub: "Fixed prices for fixed scopes. No surprise invoices.",
    tiers: [
      { blurb: "One landing page, shipped fast.", cta: { href: "#contact", label: "Get started" }, features: ["Design and build", "Light and dark themes", "Basic SEO setup", "One revision round"], name: "Sprint", price: "$4,800" },
      { blurb: "A full marketing site.", cta: { href: "#contact", label: "Start a project" }, features: ["Up to 8 pages", "Custom motion", "CMS integration", "Performance budget", "30 days of support"], featured: true, name: "Studio", price: "$12,500" },
      { blurb: "Ongoing design and engineering.", cta: { href: "#contact", label: "Talk to us" }, features: ["Dedicated team", "Weekly releases", "Analytics and tests", "Priority response"], name: "Partner", price: "Custom" },
    ],
    title: "Simple pricing",
  },
  stats: { items: [{ label: "Sites launched", value: "120+" }, { label: "Average load time", value: "0.9s" }, { label: "Client retention", value: "94%" }, { label: "Years in business", value: "9" }] },
  testimonials: {
    items: [
      { image: PEOPLE.a, name: "Maya Okafor", quote: "They took a messy brief and turned it into a site our customers actually compliment. Support tickets dropped the week it launched.", role: "Head of Product, Northwind" },
      { image: PEOPLE.b, name: "Jon Becker", quote: "Clear communication, honest estimates and nothing left half finished. We hit our launch date with room to spare.", role: "Director, Kiln & Co" },
      { image: PEOPLE.c, name: "Priya Nair", quote: "The rare team that designs and ships production code. Every handoff was clean.", role: "CTO, Fieldnote" },
    ],
    title: "What clients say",
  },
};

/** Pass a fixed key during render. The random fallback is for event handlers only. */
export const makeSection = (type: SectionType, variant?: string, key?: string): SectionInstance => ({
  key: key ?? `${type}-${Math.random().toString(36).slice(2, 8)}`,
  props: structuredClone(DEFAULT_PROPS[type]),
  type,
  variant: variant ?? META[type].variants?.[0]?.id,
});

type Seed = [SectionType, string?];
const seq = (seeds: Seed[]) => seeds.map(([type, variant], index) => makeSection(type, variant, `${type}-${index}`));

export const STARTERS: { blurb: string; id: string; label: string; make: () => SectionInstance[] }[] = [
  {
    blurb: "Everything a studio or product page needs",
    id: "landing",
    label: "Full landing page",
    make: () => seq([["nav"], ["hero", "center"], ["logos"], ["features"], ["stats"], ["testimonials"], ["pricing"], ["faq"], ["cta"], ["footer"]]),
  },
  {
    blurb: "Big type, one story, one action",
    id: "editorial",
    label: "Editorial",
    make: () => seq([["nav", "pill"], ["hero", "editorial"], ["features", "rows"], ["testimonials", "quote"], ["cta"], ["footer"]]),
  },
  {
    blurb: "Short and sharp for a launch",
    id: "launch",
    label: "Launch page",
    make: () => seq([["nav", "pill"], ["hero", "split"], ["features", "bento"], ["pricing"], ["faq"], ["footer"]]),
  },
];

export const defaultDoc = (): SiteDoc => ({ email: "hello@example.com", name: "Alder", sections: STARTERS[0].make() });

/** Props handed to a section: its own props plus the site-wide name and email where they apply. */
export const propsFor = (doc: SiteDoc, section: SectionInstance): Props => {
  const base = { ...section.props, variant: section.variant };
  if (section.type === "nav") {
    return { ...base, name: doc.name };
  }
  if (section.type === "footer") {
    return { ...base, email: doc.email, name: doc.name };
  }
  return base;
};

/* ---------- look: colours, fonts, radius ---------- */

export const FONTS = [
  { body: { family: "Geist", google: "Geist:wght@400;500;600", next: "Geist" }, heading: { family: "Geist", google: "Geist:wght@500;600;700", next: "Geist" }, id: "geist", label: "Geist" },
  { body: { family: "Figtree", google: "Figtree:wght@400;500;600", next: "Figtree" }, heading: { family: "Bricolage Grotesque", google: "Bricolage+Grotesque:wght@500;600;700", next: "Bricolage_Grotesque" }, id: "bricolage", label: "Bricolage + Figtree" },
  { body: { family: "DM Sans", google: "DM+Sans:wght@400;500;600", next: "DM_Sans" }, heading: { family: "Space Grotesk", google: "Space+Grotesk:wght@500;600;700", next: "Space_Grotesk" }, id: "space", label: "Space Grotesk + DM Sans" },
  { body: { family: "Manrope", google: "Manrope:wght@400;500;600", next: "Manrope" }, heading: { family: "Sora", google: "Sora:wght@500;600;700", next: "Sora" }, id: "sora", label: "Sora + Manrope" },
  { body: { family: "Plus Jakarta Sans", google: "Plus+Jakarta+Sans:wght@400;500;600", next: "Plus_Jakarta_Sans" }, heading: { family: "Outfit", google: "Outfit:wght@500;600;700", next: "Outfit" }, id: "outfit", label: "Outfit + Jakarta" },
  { body: { family: "Instrument Sans", google: "Instrument+Sans:wght@400;500;600", next: "Instrument_Sans" }, heading: { family: "Instrument Sans", google: "Instrument+Sans:wght@500;600;700", next: "Instrument_Sans" }, id: "instrument", label: "Instrument Sans" },
] as const;
export type FontId = (typeof FONTS)[number]["id"];

export const fontOf = (id: string) => FONTS.find((font) => font.id === id) ?? FONTS[0];

export const COMPOSE_NEUTRALS = {
  clean: {
    dark: { "--background": "#0b0b0d", "--border": "#26262b", "--card": "#121215", "--foreground": "#f4f4f5", "--muted-foreground": "#9a9aa3", "--surface": "#0f0f12" },
    label: "Clean",
    light: { "--background": "#ffffff", "--border": "#e5e7ec", "--card": "#ffffff", "--foreground": "#0e1116", "--muted-foreground": "#5d6573", "--surface": "#f5f6f8" },
  },
  mono: {
    dark: { "--background": "#0a0a0a", "--border": "#222222", "--card": "#111111", "--foreground": "#f5f5f5", "--muted-foreground": "#8f8f8f", "--surface": "#0d0d0d" },
    label: "Mono",
    light: { "--background": "#f5f5f5", "--border": "#e0e0e0", "--card": "#ffffff", "--foreground": "#0a0a0a", "--muted-foreground": "#6b6b6b", "--surface": "#ececec" },
  },
  paper: {
    dark: { "--background": "#14120e", "--border": "#2a2721", "--card": "#1a1814", "--foreground": "#f2efe6", "--muted-foreground": "#a39d90", "--surface": "#171510" },
    label: "Paper",
    light: { "--background": "#f6f3ec", "--border": "#ddd8cb", "--card": "#ffffff", "--foreground": "#1c1a16", "--muted-foreground": "#6b665b", "--surface": "#efebe0" },
  },
  slate: {
    dark: { "--background": "#060d1c", "--border": "#1c2a47", "--card": "#0d1933", "--foreground": "#eaf0fb", "--muted-foreground": "#93a3bf", "--surface": "#0b1630" },
    label: "Slate",
    light: { "--background": "#ffffff", "--border": "#dde4ef", "--card": "#ffffff", "--foreground": "#0b1b3a", "--muted-foreground": "#5b6b85", "--surface": "#f3f6fb" },
  },
} as const;
export type ComposeNeutral = keyof typeof COMPOSE_NEUTRALS;

export const composeTokens = (look: Look, mode: Mode): Record<string, string> => {
  const neutral = COMPOSE_NEUTRALS[look.neutral as ComposeNeutral] ?? COMPOSE_NEUTRALS.clean;
  const brand = mode === "dark" ? forDark(look.accent) : look.accent;
  return { ...neutral[mode], "--brand": brand, "--brand-ink": inkFor(brand), "--radius": `${look.radius}px` };
};

export const DEFAULT_LOOK: Look = { accent: "#1f5fff", font: "geist", mode: "light", neutral: "clean", radius: 12 };
