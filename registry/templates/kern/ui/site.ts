import { PEOPLE, PHOTOS } from "./photos";

/** Everything specific to you lives here. Edit this file and the whole page follows. */
export const SITE = {
  name: "Kern",
  person: "Nora Lindqvist",
  role: "Design engineer",
  email: "rahulwebjs@gmail.com",
  location: "Gothenburg, Sweden",
  availability: "Booking projects from March",
  description:
    "Kern is an independent design engineering practice. I take interfaces from a Figma frame to production code, with the motion, states and details that usually get lost on the way.",
};

export const NAV = [
  { id: "top", label: "Top", href: "#top" },
  { id: "work", label: "Work", href: "#work" },
  { id: "lab", label: "Lab", href: "#lab" },
  { id: "process", label: "Process", href: "#process" },
  { id: "notes", label: "Notes", href: "#notes" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: 11, suffix: "+", label: "years building interfaces for the web" },
  { value: 140, suffix: "+", label: "components shipped to production" },
  { value: 98, suffix: "", label: "median Lighthouse score on launch" },
  { value: 3, suffix: "", label: "days from first call to first prototype" },
];

export const CLIENTS = [
  { name: "Northwind", tag: "Fintech", mark: "N" },
  { name: "Fieldnote", tag: "Productivity", mark: "F" },
  { name: "Meridian", tag: "Media", mark: "M" },
  { name: "Kiln & Co", tag: "Retail", mark: "K" },
];

export const WORK = [
  {
    client: "Northwind Banking",
    kind: "Payments flow prototype",
    title: "A payments flow that stopped losing people at step three",
    img: PHOTOS.dashboard,
    tags: ["Prototype", "React", "Motion"],
    metric: { value: "+27%", label: "completed payments" },
    big: true,
  },
  {
    client: "Fieldnote",
    kind: "Offline-first editor",
    title: "An offline-first editor with a calm, fast feel",
    img: PHOTOS.code,
    tags: ["Design system", "TypeScript"],
    metric: { value: "38 ms", label: "median input latency" },
    big: false,
  },
  {
    client: "Meridian Studio",
    kind: "Component library",
    title: "A component library four teams actually adopted",
    img: PHOTOS.swatches,
    tags: ["Tokens", "Storybook"],
    metric: { value: "62", label: "components, one source" },
    big: false,
  },
];

export const LAB = [
  { id: "magnet", title: "Magnetic pull", note: "A button that leans toward the cursor and settles back on a spring." },
  { id: "switch", title: "Overshoot switch", note: "A toggle with a little give. Flip it and watch the thumb land." },
  { id: "contrast", title: "Contrast check", note: "Two colours, one honest WCAG ratio, updated as you drag." },
  { id: "race", title: "Easing race", note: "Same distance, four curves. Press play and feel the difference." },
  { id: "rubber", title: "Rubber band", note: "Drag it anywhere. It always finds its way home." },
  { id: "reorder", title: "Reorder list", note: "Drag the rows. Neighbours make room as you move." },
];

export const STEPS = [
  { days: "Days 1 to 3", title: "Audit", body: "I read your product, your design files and your code. You get a short list of what feels off and why, ranked by how much it costs you." },
  { days: "Week 1", title: "Prototype", body: "I build the hardest interaction first, in the real stack, so you can click it. Opinions get settled with something that moves." },
  { days: "Weeks 2 to 4", title: "Build", body: "Production components with every state, keyboard support and motion tuned. Small pull requests, reviewed by your team as we go." },
  { days: "Final week", title: "Hand off", body: "Docs, tokens and a recorded walkthrough, so your team can keep going without me. I stay on call for the first month." },
];

export const PLANS = [
  { name: "Prototype sprint", price: "$6,500", unit: "2 weeks", blurb: "One hard interaction, built and ready to test.", items: ["A working prototype in your stack", "Motion and state spec", "Two review calls", "Handoff notes"], featured: false },
  { name: "Embedded", price: "$9,800", unit: "per month", blurb: "I join your team two days a week and ship with you.", items: ["Production components and pull requests", "Design system upkeep", "Weekly demo for stakeholders", "Cancel any month"], featured: true },
  { name: "System audit", price: "$2,400", unit: "1 week", blurb: "A clear read on your UI before you commit to a plan.", items: ["Review of design and code", "Ranked list of fixes", "Token and component map", "A 60 minute readout"], featured: false },
];

export const NOTES = [
  { date: "Oct 2026", title: "Why your springs feel wrong", tag: "Motion", read: "6 min", img: PHOTOS.dark },
  { date: "Aug 2026", title: "A focus ring that works on every background", tag: "Accessibility", read: "4 min", img: PHOTOS.code },
  { date: "Jun 2026", title: "Tokens first, components second", tag: "Systems", read: "8 min", img: PHOTOS.swatches },
  { date: "Apr 2026", title: "What I check before I merge a transition", tag: "Craft", read: "5 min", img: PHOTOS.tablet },
];

export const FAQ = [
  { id: "price", title: "How do you price a project?", content: "Fixed scope, fixed price, agreed before we start. If the scope changes, we agree the new price in writing before any extra work begins." },
  { id: "team", title: "Can you work with our designers?", content: "That is the usual setup. I join your design channel, review files early and flag anything that will be expensive to build before it is signed off." },
  { id: "stack", title: "What do you build with?", content: "React and TypeScript, usually Next.js, with Tailwind or your own CSS. I use Motion for animation and Storybook when a team needs a shared library." },
  { id: "start", title: "How soon can you start?", content: "A prototype sprint can begin within two weeks. Embedded work depends on my calendar, and the banner at the top of this page is always current." },
];

export const QUOTES = [
  { q: "Nora built the payments prototype in four days and it changed the whole conversation. We stopped arguing about it and started testing it.", name: "Maya Okafor", role: "Head of Product, Northwind", img: PEOPLE.a },
  { q: "Our library finally has an owner who cares about motion and about contrast. Support tickets about the UI nearly vanished.", name: "Jon Becker", role: "Engineering lead, Meridian", img: PEOPLE.b },
  { q: "Clear estimates, small pull requests and a handoff that actually let us keep going alone.", name: "Priya Nair", role: "CTO, Fieldnote", img: PEOPLE.c },
];
