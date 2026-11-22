import { PEOPLE, PHOTOS } from "./photos";

/** Everything personal lives here. Edit this file and the whole page follows. */
export const SITE = {
  name: "Alex Morgan",
  role: "Product designer & front-end developer",
  location: "Berlin, Germany",
  timezone: "Europe/Berlin",
  email: "rahulwebjs@gmail.com",
  bio: "I design and build web products for startups and small teams. Eight years of shipping interfaces people enjoy using, from first sketch to production code.",
  available: true,
  links: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
    { label: "X", href: "https://x.com" },
  ],
};

export const STATS = [
  { value: 8, suffix: "+", label: "Years of experience" },
  { value: 60, suffix: "+", label: "Projects shipped" },
  { value: 24, suffix: "", label: "Happy clients" },
];

export const PROJECTS = [
  { title: "Northwind Banking", kind: "Product design & build", year: "2025", tags: ["Next.js", "Design system"], img: PHOTOS.tablet, blurb: "A mobile-first banking dashboard with a component library shared by four teams." },
  { title: "Fieldnote", kind: "Web app", year: "2025", tags: ["React", "TypeScript"], img: PHOTOS.code, blurb: "Offline-first notes for field researchers. Syncs when the signal returns." },
  { title: "Meridian Studio", kind: "Brand & website", year: "2024", tags: ["Branding", "Motion"], img: PHOTOS.swatches, blurb: "Identity and marketing site for an architecture studio, with scroll-driven project stories." },
  { title: "Orbit Analytics", kind: "SaaS dashboard", year: "2024", tags: ["Charts", "Performance"], img: PHOTOS.dark, blurb: "Realtime product analytics that renders 100k data points at 60fps." },
  { title: "Kiln & Co", kind: "Ecommerce", year: "2023", tags: ["Shopify", "Headless"], img: PHOTOS.laptop, blurb: "Headless storefront that lifted conversion 2.1× for a ceramics brand." },
];

export const EXPERIENCE = [
  { role: "Senior Product Designer", org: "Northwind", years: "2023 — Now", points: ["Lead design for the core banking app used by 400k people", "Built the design system adopted across four product teams", "Cut onboarding drop-off by 31% with a redesigned flow"] },
  { role: "Front-end Developer", org: "Fieldnote", years: "2021 — 2023", points: ["Shipped the offline sync engine and editor in React", "Introduced visual regression tests that caught 120+ UI bugs", "Mentored three junior developers"] },
  { role: "Designer / Developer", org: "Studio Lumen", years: "2018 — 2021", points: ["Designed and built 30+ marketing sites for startups", "Set up the agency's component starter and review process"] },
];

export const SERVICES = [
  { title: "Product design", body: "Research, flows and polished interfaces for web apps, from first wireframe to final handoff.", items: ["UX audits", "Prototypes", "Design systems"] },
  { title: "Front-end development", body: "Fast, accessible React and Next.js builds with careful motion and clean, maintainable code.", items: ["Next.js", "TypeScript", "Animation"] },
  { title: "Websites & branding", body: "Marketing sites and visual identities that explain what you do in the first scroll.", items: ["Landing pages", "Brand identity", "CMS setup"] },
];

export const TESTIMONIALS = [
  { q: "Alex took our messy dashboard and made it feel obvious. Support tickets dropped the week it shipped.", name: "Maya Okafor", role: "Head of Product, Northwind", img: PEOPLE.a },
  { q: "The rare designer who also ships production code. Every handoff was clean and every deadline was met.", name: "Priya Nair", role: "CTO, Fieldnote", img: PEOPLE.b },
  { q: "Our site went from forgettable to the thing prospects mention on calls. Worth every hour.", name: "Daniel Reyes", role: "Founder, Meridian Studio", img: PEOPLE.c },
  { q: "Communicates clearly, estimates honestly, and sweats the details nobody asked about.", name: "Jon Becker", role: "Director, Kiln & Co", img: PEOPLE.d },
];

export const STACK = ["Next.js", "React", "TypeScript", "Tailwind", "Node.js", "Figma", "Framer Motion", "PostgreSQL", "Vercel", "Storybook", "GraphQL", "Playwright"];

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];
