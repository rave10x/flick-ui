"use client";

import { ArrowDownIcon, ArrowUpIcon, PlusIcon, Trash2Icon } from "lucide-react";

import type { Field, Props } from "@/lib/composer";

export const INPUT =
  "bg-card w-full min-w-0 rounded-lg border px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";

const Label = ({ children }: { children: React.ReactNode }) => <span className="text-muted-foreground mb-1 block text-xs font-medium">{children}</span>;

const blank = (fields: Field[]): Props => {
  const out: Props = {};
  for (const field of fields) {
    if (field.kind === "list" || field.kind === "strings") {
      out[field.key] = [];
    } else if (field.kind === "link") {
      out[field.key] = { href: "#", label: "" };
    } else if (field.kind === "bool") {
      out[field.key] = false;
    } else {
      out[field.key] = "";
    }
  }
  return out;
};

const move = <T,>(list: T[], from: number, to: number) => {
  if (to < 0 || to >= list.length) {
    return list;
  }
  const next = [...list];
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
};

interface FieldProps {
  field: Field;
  onChange: (value: unknown) => void;
  // dynamic shape driven by the schema
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any;
}

const FieldInput = ({ field, onChange, value }: FieldProps) => {
  if (field.kind === "list") {
    const items: Props[] = Array.isArray(value) ? value : [];
    return (
      <div className="flex flex-col gap-2">
        <Label>{field.label}</Label>
        {items.map((item, index) => (
          <details className="bg-card group rounded-xl border" key={`${index}-${field.key}`}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5 text-sm font-medium [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 truncate">{item[field.titleKey] || `New ${field.noun}`}</span>
              <span className="flex shrink-0 items-center gap-0.5" onClick={(event) => event.preventDefault()}>
                <button aria-label="Move up" className="hover:bg-accent grid size-7 cursor-pointer place-items-center rounded-md" onClick={() => onChange(move(items, index, index - 1))} type="button">
                  <ArrowUpIcon className="size-3.5" />
                </button>
                <button aria-label="Move down" className="hover:bg-accent grid size-7 cursor-pointer place-items-center rounded-md" onClick={() => onChange(move(items, index, index + 1))} type="button">
                  <ArrowDownIcon className="size-3.5" />
                </button>
                <button aria-label={`Remove ${field.noun}`} className="hover:bg-accent grid size-7 cursor-pointer place-items-center rounded-md" onClick={() => onChange(items.filter((_, i) => i !== index))} type="button">
                  <Trash2Icon className="size-3.5" />
                </button>
              </span>
            </summary>
            <div className="border-t p-3">
              <FieldsEditor fields={field.fields} onChange={(next) => onChange(items.map((existing, i) => (i === index ? next : existing)))} value={item} />
            </div>
          </details>
        ))}
        <button
          className="hover:bg-accent inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-dashed text-sm font-medium transition-colors"
          onClick={() => onChange([...items, items.length ? structuredClone(items[items.length - 1]) : blank(field.fields)])}
          type="button"
        >
          <PlusIcon className="size-3.5" />
          Add {field.noun}
        </button>
      </div>
    );
  }

  if (field.kind === "link") {
    const link = value ?? { href: "", label: "" };
    return (
      <div>
        <Label>{field.label}</Label>
        <div className="grid grid-cols-2 gap-2">
          <input aria-label={`${field.label} text`} className={INPUT} onChange={(event) => onChange({ ...link, label: event.target.value })} placeholder="Text" value={link.label ?? ""} />
          <input aria-label={`${field.label} link`} className={INPUT} onChange={(event) => onChange({ ...link, href: event.target.value })} placeholder="#contact" value={link.href ?? ""} />
        </div>
      </div>
    );
  }

  if (field.kind === "bool") {
    return (
      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input checked={Boolean(value)} className="size-4 cursor-pointer" onChange={(event) => onChange(event.target.checked)} type="checkbox" />
        {field.label}
      </label>
    );
  }

  if (field.kind === "strings") {
    const list: string[] = Array.isArray(value) ? value : [];
    return (
      <div>
        <Label>{field.label} (one per line)</Label>
        <textarea className={INPUT} onChange={(event) => onChange(event.target.value.split("\n"))} rows={4} value={list.join("\n")} />
      </div>
    );
  }

  if (field.kind === "longtext") {
    return (
      <div>
        <Label>{field.label}</Label>
        <textarea className={INPUT} onChange={(event) => onChange(event.target.value)} rows={3} value={value ?? ""} />
      </div>
    );
  }

  return (
    <div>
      <Label>{field.label}</Label>
      <div className="flex items-center gap-2">
        {field.kind === "image" && value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="" className="size-9 shrink-0 rounded-md border object-cover" src={value} />
        ) : null}
        <input className={INPUT} onChange={(event) => onChange(event.target.value)} placeholder={field.kind === "image" ? "https://..." : ""} value={value ?? ""} />
      </div>
    </div>
  );
};

export const FieldsEditor = ({ fields, onChange, value }: { fields: Field[]; onChange: (next: Props) => void; value: Props }) => (
  <div className="flex flex-col gap-3.5">
    {fields.map((field) => (
      <FieldInput field={field} key={field.key} onChange={(next) => onChange({ ...value, [field.key]: next })} value={value[field.key]} />
    ))}
  </div>
);
