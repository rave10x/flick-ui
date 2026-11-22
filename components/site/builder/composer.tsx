"use client";

import { ChevronLeftIcon, GripVerticalIcon, LayoutTemplateIcon, MonitorIcon, MoonIcon, PlusIcon, SmartphoneIcon, SunIcon, TabletIcon, Trash2Icon } from "lucide-react";
import { motion, Reorder } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { FieldsEditor, INPUT } from "@/components/site/builder/fields";
import { CopyButton } from "@/components/site/copy-button";
import { ACCENTS, normalizeHex } from "@/lib/builder";
import { ADDABLE, COMPOSE_NEUTRALS, type ComposeNeutral, composeTokens, DEFAULT_LOOK, defaultDoc, FONTS, fontOf, type Look, makeSection, META, propsFor, type SectionInstance, type SectionType, type SiteDoc, STARTERS } from "@/lib/composer";
import { decodePayloadBrowser, encodePayload } from "@/lib/composer-codec";
import { REGISTRY_URL } from "@/lib/registry";
import { Cta } from "@/registry/composer/cta";
import { Faq } from "@/registry/composer/faq";
import { Features } from "@/registry/composer/features";
import { Footer } from "@/registry/composer/footer";
import { Hero } from "@/registry/composer/hero";
import { Logos } from "@/registry/composer/logos";
import { Nav } from "@/registry/composer/nav";
import { Pricing } from "@/registry/composer/pricing";
import { Stats } from "@/registry/composer/stats";
import { Testimonials } from "@/registry/composer/testimonials";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const COMPONENTS: Record<SectionType, (props: any) => React.ReactNode> = { cta: Cta, faq: Faq, features: Features, footer: Footer, hero: Hero, logos: Logos, nav: Nav, pricing: Pricing, stats: Stats, testimonials: Testimonials };

const DEVICES = [
  { icon: MonitorIcon, id: "desktop", label: "Desktop", width: "100%" },
  { icon: TabletIcon, id: "tablet", label: "Tablet", width: "820px" },
  { icon: SmartphoneIcon, id: "mobile", label: "Mobile", width: "390px" },
] as const;

const DRAFT_KEY = "flick-composer-draft";
type Tab = "design" | "export" | "page";

const Label = ({ children }: { children: React.ReactNode }) => <p className="text-muted-foreground mb-2.5 font-mono text-[11px] tracking-[0.16em] uppercase">{children}</p>;

export const Composer = () => {
  const [doc, setDoc] = useState<SiteDoc>(defaultDoc);
  const [look, setLook] = useState<Look>(DEFAULT_LOOK);
  const [tab, setTab] = useState<Tab>("page");
  const [editing, setEditing] = useState<string | null>(null);
  const [device, setDevice] = useState<(typeof DEVICES)[number]["id"]>("desktop");
  const [hex, setHex] = useState(DEFAULT_LOOK.accent);
  const [code, setCode] = useState("");
  const [adding, setAdding] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  /* Restore from a share link or the last draft. Everything async so no state is set synchronously in the effect. */
  useEffect(() => {
    let live = true;
    const run = async () => {
      const fromLink = new URLSearchParams(window.location.hash.slice(1)).get("s");
      let payload = fromLink ? await decodePayloadBrowser(fromLink) : null;
      if (!payload) {
        try {
          payload = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");
        } catch {
          payload = null;
        }
      }
      if (live && payload?.doc?.sections?.length && payload.look) {
        setDoc(payload.doc);
        setLook(payload.look);
        setHex(payload.look.accent);
      }
      loaded.current = true;
    };
    void run();
    return () => {
      live = false;
    };
  }, []);

  /* Autosave the draft and keep the install link current. */
  useEffect(() => {
    if (!loaded.current) {
      return;
    }
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ doc, look }));
    } catch {
      /* storage can be unavailable */
    }
  }, [doc, look]);

  useEffect(() => {
    let live = true;
    void encodePayload({ doc, look }).then((value) => live && setCode(value));
    return () => {
      live = false;
    };
  }, [doc, look]);

  const patchSection = useCallback((key: string, patch: Partial<SectionInstance>) => setDoc((current) => ({ ...current, sections: current.sections.map((section) => (section.key === key ? { ...section, ...patch } : section)) })), []);

  const focusSection = (key: string) => {
    setEditing(key);
    stage.current?.querySelector(`[data-key="${key}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const addSection = (type: SectionType) => {
    const section = makeSection(type);
    setDoc((current) => {
      const sections = [...current.sections];
      const footerAt = sections.findIndex((item) => item.type === "footer");
      const navFirst = type === "nav";
      if (navFirst) {
        sections.unshift(section);
      } else if (footerAt >= 0 && type !== "footer") {
        sections.splice(footerAt, 0, section);
      } else {
        sections.push(section);
      }
      return { ...current, sections };
    });
    setAdding(false);
    setEditing(section.key);
    setTimeout(() => stage.current?.querySelector(`[data-key="${section.key}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  };

  const pickAccent = (value: string) => {
    setHex(value);
    const ok = normalizeHex(value);
    if (ok) {
      setLook((current) => ({ ...current, accent: ok }));
    }
  };

  const editingSection = doc.sections.find((section) => section.key === editing);
  const tokens = composeTokens(look, look.mode);
  const font = fontOf(look.font);
  const width = DEVICES.find((item) => item.id === device)?.width ?? "100%";
  const installUrl = `${REGISTRY_URL}/api/site?c=${code}`;
  const usedTypes = new Set(doc.sections.map((section) => section.type));

  const googleHref = `https://fonts.googleapis.com/css2?family=${font.heading.google}&family=${font.body.google}&display=swap`;

  return (
    <div className="grid flex-1 lg:h-[calc(100vh-7rem)] lg:grid-cols-[400px_minmax(0,1fr)]">
      <aside className="order-2 flex min-h-0 min-w-0 flex-col border-t lg:order-1 lg:border-t-0 lg:border-r">
        <div className="bg-muted m-4 mb-0 flex rounded-xl border p-1" role="tablist">
          {(["page", "design", "export"] as Tab[]).map((id) => (
            <button
              aria-selected={tab === id}
              className={`h-8 flex-1 cursor-pointer rounded-lg text-sm capitalize transition-colors ${tab === id ? "bg-card font-medium shadow-sm" : "text-muted-foreground"}`}
              key={id}
              onClick={() => setTab(id)}
              role="tab"
              type="button"
            >
              {id}
            </button>
          ))}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          {tab === "page" && !editingSection ? (
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <div>
                  <span className="text-muted-foreground mb-1 block text-xs font-medium">Site name</span>
                  <input className={INPUT} onChange={(event) => setDoc({ ...doc, name: event.target.value })} value={doc.name} />
                </div>
                <div>
                  <span className="text-muted-foreground mb-1 block text-xs font-medium">Contact email</span>
                  <input className={INPUT} onChange={(event) => setDoc({ ...doc, email: event.target.value })} value={doc.email} />
                </div>
              </div>

              <div>
                <Label>Sections</Label>
                <Reorder.Group axis="y" className="flex flex-col gap-1.5" onReorder={(sections) => setDoc({ ...doc, sections })} values={doc.sections}>
                  {doc.sections.map((section) => (
                    <Reorder.Item className="bg-card flex items-center gap-1 rounded-xl border pr-1.5" key={section.key} value={section}>
                      <span aria-hidden className="text-muted-foreground grid size-9 shrink-0 cursor-grab place-items-center active:cursor-grabbing">
                        <GripVerticalIcon className="size-4" />
                      </span>
                      <button className="min-w-0 flex-1 cursor-pointer py-2.5 text-left text-sm" onClick={() => focusSection(section.key)} type="button">
                        <b className="font-medium">{META[section.type].label}</b>
                        {section.variant && META[section.type].variants ? <span className="text-muted-foreground ml-2 text-xs">{META[section.type].variants?.find((v) => v.id === section.variant)?.label}</span> : null}
                      </button>
                      <button
                        aria-label={`Remove ${META[section.type].label}`}
                        className="hover:bg-accent text-muted-foreground grid size-8 cursor-pointer place-items-center rounded-lg"
                        onClick={() => setDoc({ ...doc, sections: doc.sections.filter((item) => item.key !== section.key) })}
                        type="button"
                      >
                        <Trash2Icon className="size-3.5" />
                      </button>
                    </Reorder.Item>
                  ))}
                </Reorder.Group>

                {adding ? (
                  <div className="mt-3 grid gap-1.5 rounded-xl border p-2">
                    {ADDABLE.map((type) => {
                      const blocked = META[type].single && usedTypes.has(type);
                      return (
                        <button className="hover:bg-accent flex cursor-pointer flex-col rounded-lg px-3 py-2 text-left text-sm disabled:cursor-not-allowed disabled:opacity-40" disabled={blocked} key={type} onClick={() => addSection(type)} type="button">
                          <b className="font-medium">{META[type].label}</b>
                          <span className="text-muted-foreground text-xs">{blocked ? "Already on the page" : META[type].blurb}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <button className="hover:bg-accent mt-3 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed text-sm font-medium transition-colors" onClick={() => setAdding(true)} type="button">
                    <PlusIcon className="size-4" />
                    Add a section
                  </button>
                )}
              </div>

              <div>
                <Label>Start over from</Label>
                <div className="grid gap-1.5">
                  {STARTERS.map((starter) => (
                    <button
                      className="hover:bg-accent flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition-colors"
                      key={starter.id}
                      onClick={() => {
                        setDoc({ ...doc, sections: starter.make() });
                        setEditing(null);
                      }}
                      type="button"
                    >
                      <LayoutTemplateIcon className="text-muted-foreground size-4 shrink-0" />
                      <span>
                        <b className="block font-medium">{starter.label}</b>
                        <span className="text-muted-foreground text-xs">{starter.blurb}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {tab === "page" && editingSection ? (
            <div className="flex flex-col gap-5">
              <button className="text-muted-foreground hover:text-foreground inline-flex w-fit cursor-pointer items-center gap-1 text-sm font-medium" onClick={() => setEditing(null)} type="button">
                <ChevronLeftIcon className="size-4" />
                All sections
              </button>
              <h2 className="text-lg font-semibold tracking-tight">{META[editingSection.type].label}</h2>
              {META[editingSection.type].variants ? (
                <div>
                  <Label>Layout</Label>
                  <div className="bg-muted flex rounded-xl border p-1">
                    {META[editingSection.type].variants?.map((variant) => (
                      <button
                        className={`h-8 flex-1 cursor-pointer rounded-lg text-sm transition-colors ${editingSection.variant === variant.id ? "bg-card font-medium shadow-sm" : "text-muted-foreground"}`}
                        key={variant.id}
                        onClick={() => patchSection(editingSection.key, { variant: variant.id })}
                        type="button"
                      >
                        {variant.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
              <FieldsEditor fields={META[editingSection.type].fields} onChange={(props) => patchSection(editingSection.key, { props })} value={editingSection.props} />
            </div>
          ) : null}

          {tab === "design" ? (
            <div className="flex flex-col gap-7">
              <div>
                <Label>Mode</Label>
                <div className="bg-muted flex rounded-xl border p-1">
                  {(["light", "dark"] as const).map((mode) => (
                    <button className={`flex h-8 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-sm transition-colors ${look.mode === mode ? "bg-card font-medium shadow-sm" : "text-muted-foreground"}`} key={mode} onClick={() => setLook({ ...look, mode })} type="button">
                      {mode === "light" ? <SunIcon className="size-3.5" /> : <MoonIcon className="size-3.5" />}
                      {mode === "light" ? "Light" : "Dark"}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label>Accent</Label>
                <div className="flex flex-wrap gap-2">
                  {ACCENTS.map((item) => (
                    <button aria-label={item.label} aria-pressed={look.accent === item.hex} className={`size-8 cursor-pointer rounded-full ring-offset-2 ring-offset-[var(--background)] transition-transform hover:scale-110 ${look.accent === item.hex ? "ring-foreground ring-2" : ""}`} key={item.hex} onClick={() => pickAccent(item.hex)} style={{ background: item.hex }} title={item.label} type="button" />
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <input aria-label="Pick a custom colour" className="size-9 shrink-0 cursor-pointer rounded-lg border bg-transparent p-0.5" onChange={(event) => pickAccent(event.target.value)} type="color" value={look.accent} />
                  <input aria-label="Accent hex" className={`${INPUT} font-mono`} onChange={(event) => pickAccent(event.target.value)} spellCheck={false} value={hex} />
                </div>
              </div>
              <div>
                <Label>Surfaces</Label>
                <div className="grid grid-cols-4 gap-2">
                  {(Object.keys(COMPOSE_NEUTRALS) as ComposeNeutral[]).map((id) => (
                    <button aria-pressed={look.neutral === id} className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border p-2 text-xs transition-colors ${look.neutral === id ? "border-foreground bg-card shadow-sm" : "hover:bg-accent"}`} key={id} onClick={() => setLook({ ...look, neutral: id })} type="button">
                      <span className="grid h-8 w-full place-items-center rounded-md border text-[10px] font-bold" style={{ background: COMPOSE_NEUTRALS[id][look.mode]["--background"], color: COMPOSE_NEUTRALS[id][look.mode]["--foreground"] }}>
                        Aa
                      </span>
                      {COMPOSE_NEUTRALS[id].label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label>Typefaces</Label>
                <div className="grid gap-1.5">
                  {FONTS.map((item) => (
                    <button aria-pressed={look.font === item.id} className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-colors ${look.font === item.id ? "border-foreground bg-card shadow-sm" : "hover:bg-accent"}`} key={item.id} onClick={() => setLook({ ...look, font: item.id })} type="button">
                      <span className="block text-sm font-medium">{item.label}</span>
                      <span className="text-muted-foreground text-xs">Headings {item.heading.family}, text {item.body.family}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <Label>Corner radius</Label>
                  <span className="text-muted-foreground mb-2.5 font-mono text-xs">{look.radius}px</span>
                </div>
                <input aria-label="Corner radius" className="accent-foreground w-full cursor-pointer" max={28} min={0} onChange={(event) => setLook({ ...look, radius: Number(event.target.value) })} type="range" value={look.radius} />
              </div>
            </div>
          ) : null}

          {tab === "export" ? (
            <div className="flex flex-col gap-5">
              <p className="text-muted-foreground text-sm text-pretty">Run this in any Next.js project that already uses shadcn. It writes your page, your content file, your fonts and your colours. The code is yours to edit afterwards.</p>
              <div className="bg-card relative overflow-hidden rounded-xl border">
                <div className="absolute top-1.5 right-1.5">
                  <CopyButton value={`npx shadcn@latest add "${installUrl}"`} />
                </div>
                <pre className="max-h-48 overflow-auto p-4 pr-12 font-mono text-[12px] leading-relaxed break-all whitespace-pre-wrap">{`npx shadcn@latest add "${installUrl.slice(0, 120)}${installUrl.length > 120 ? "…" : ""}"`}</pre>
              </div>
              <p className="text-muted-foreground text-xs">The link holds your whole design ({Math.round(code.length / 1024 * 10) / 10} KB). Copy it with the button, not by hand.</p>
              <div className="grid gap-2">
                <button
                  className="hover:bg-accent inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border text-sm font-medium transition-colors"
                  onClick={() => navigator.clipboard.writeText(`${window.location.origin}/builder#s=${code}`)}
                  type="button"
                >
                  Copy edit link
                </button>
              </div>
              <ul className="text-muted-foreground list-disc space-y-1 pl-4 text-sm">
                <li>{doc.sections.length} sections</li>
                <li>All text and images in one file: components/flick-site/site.ts</li>
                <li>Dark mode tokens included</li>
              </ul>
            </div>
          ) : null}
        </div>
      </aside>

      <section className="order-1 flex min-h-0 min-w-0 flex-col lg:order-2">
        <div className="flex items-center justify-between gap-3 border-b px-4 py-2.5">
          <p className="text-muted-foreground flex items-center gap-2 text-sm">
            <span className="size-2 rounded-full bg-emerald-500" />
            Live preview
          </p>
          <div className="bg-muted hidden rounded-xl border p-1 sm:flex" role="tablist">
            {DEVICES.map((item) => (
              <button aria-label={item.label} aria-selected={device === item.id} className={`grid h-8 w-10 cursor-pointer place-items-center rounded-lg ${device === item.id ? "bg-card shadow-sm" : "text-muted-foreground"}`} key={item.id} onClick={() => setDevice(item.id)} role="tab" type="button">
                <item.icon className="size-4" />
              </button>
            ))}
          </div>
        </div>
        <div className="bg-muted/50 flex min-h-[70vh] flex-1 justify-center px-3 py-5 [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_10%,transparent)_1px,transparent_1px)] [background-size:20px_20px] sm:px-6 lg:min-h-0">
          <motion.div animate={{ width }} className="relative h-full min-h-[70vh] max-w-full overflow-hidden rounded-2xl border shadow-[0_40px_100px_-40px_rgb(0_0_0/0.5)] lg:min-h-0" initial={false} transition={{ damping: 34, stiffness: 240, type: "spring" }}>
            <link href={googleHref} precedence="default" rel="stylesheet" />
            <div
              className="bg-background text-foreground size-full overflow-y-auto scroll-smooth"
              ref={stage}
              style={{ ...(tokens as React.CSSProperties), "--fl-body": `"${font.body.family}", ui-sans-serif, system-ui, sans-serif`, "--fl-heading": `"${font.heading.family}", ui-sans-serif, system-ui, sans-serif`, fontFamily: "var(--fl-body)" } as React.CSSProperties}
            >
              {doc.sections.map((section) => {
                const Component = COMPONENTS[section.type];
                return (
                  <div className={`relative ${editing === section.key ? "outline-brand outline-2 -outline-offset-2" : ""}`} data-key={section.key} key={section.key}>
                    <Component {...propsFor(doc, section)} />
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
