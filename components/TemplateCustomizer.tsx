"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  Monitor,
  Plus,
  RotateCcw,
  Smartphone,
  Trash2,
  Undo2,
  Upload,
} from "lucide-react";
import { DASHBOARD_PATH } from "@/lib/links";
import { getTemplate, type TemplateField, type TemplateFieldType } from "@/lib/templates";
import {
  FONTS,
  PRESETS,
  SECTION_INFO,
  defaultSite,
  emptySection,
  fieldKey,
  loadSaved,
  newId,
  parseSite,
  writeSaved,
  type Brand,
  type FontId,
  type Item,
  type PresetId,
  type Saved,
  type Section,
  type SectionType,
  type Site,
} from "@/lib/template-customization";
import { cn } from "@/lib/utils";
import { SitePreview } from "./SitePreview";

const INPUT =
  "h-10 w-full rounded-[6px] border border-line bg-paper px-3 text-[14px] text-ink outline-none placeholder:text-faint focus:border-marker";
const AREA =
  "w-full resize-y rounded-[6px] border border-line bg-paper p-3 text-[14px] text-ink outline-none placeholder:text-faint focus:border-marker";
const LABEL = "text-[12px] font-semibold text-graphite";
const SMALL_BTN =
  "inline-flex h-8 items-center gap-1.5 rounded-[6px] border border-line px-2.5 text-[12px] font-semibold text-ink hover:border-marker disabled:opacity-40 disabled:hover:border-line";
const ICON_BTN = "rounded-[6px] p-1.5 text-graphite hover:bg-sheet-2 hover:text-ink disabled:opacity-30";
const SWATCHES = ["#fbd10d", "#fb7a0a", "#ef4444", "#ec4899", "#8b5cf6", "#3b82f6", "#0ea5e9", "#10b981", "#15151a"];
const MAX_IMAGE = 300_000;
const HISTORY = 60;

type Tab = "brand" | "sections" | "fields";

function move<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const next = [...list];
  const [x] = next.splice(from, 1);
  next.splice(to, 0, x);
  return next;
}

/** Reads an image file as a data URL, refusing big ones (they live in localStorage). */
function readImage(e: ChangeEvent<HTMLInputElement>, done: (url: string) => void) {
  const file = e.target.files?.[0];
  e.target.value = "";
  if (!file) return;
  if (file.size > MAX_IMAGE) {
    alert("Please pick an image under 300 KB, or paste an image link instead.");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => done(String(reader.result));
  reader.readAsDataURL(file);
}

export default function TemplateCustomizer({
  orgId,
  slug,
  officeName,
}: {
  orgId: string;
  slug: string;
  officeName: string;
}) {
  const template = getTemplate(slug);
  const [saved, setSaved] = useState<Saved | undefined>();
  const [site, setSite] = useState<Site | null>(null);
  const [dirty, setDirty] = useState(false);
  const [tab, setTab] = useState<Tab>("brand");
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [narrow, setNarrow] = useState(false);
  const [status, setStatus] = useState("");
  const history = useRef<Site[]>([]);
  const [canUndo, setCanUndo] = useState(false);
  const importRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!template) return;
    const s = loadSaved(orgId, slug);
    setSaved(s);
    setSite(s?.draft ?? defaultSite(template, officeName));
    history.current = [];
    setCanUndo(false);
    setDirty(false);
  }, [orgId, slug, officeName, template]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const update = useCallback((fn: (s: Site) => Site) => {
    setSite((prev) => {
      if (!prev) return prev;
      history.current = [...history.current.slice(-HISTORY + 1), prev];
      return fn(prev);
    });
    setCanUndo(true);
    setDirty(true);
    setStatus("");
  }, []);

  if (!template) {
    return (
      <p className="py-20 text-center text-graphite">
        That template wasn&apos;t found. <Link href={DASHBOARD_PATH} className="underline">Back to the dashboard</Link>
      </p>
    );
  }
  if (!site) return null;

  const setBrand = (patch: Partial<Brand>) =>
    update((s) => ({
      ...s,
      brand: {
        ...s.brand,
        ...patch,
        // A preset is a font, corner and theme combination; changing one of those makes the style custom.
        preset: patch.preset ?? ("font" in patch || "radius" in patch || "mode" in patch ? "custom" : s.brand.preset),
      },
    }));
  const setSection = (id: string, patch: Partial<Section>) =>
    update((s) => ({ ...s, sections: s.sections.map((x) => (x.id === id ? { ...x, ...patch } : x)) }));

  function undo() {
    const prev = history.current.pop();
    if (!prev) return;
    setSite(prev);
    setCanUndo(history.current.length > 0);
    setDirty(true);
  }

  function persist(next: Saved, message: string) {
    try {
      writeSaved(orgId, slug, next);
      setSaved(next);
      setDirty(false);
      setStatus(message);
    } catch {
      setStatus("Couldn't save: this browser's storage is full. Use smaller images or image links.");
    }
  }

  function saveDraft() {
    persist({ ...saved, draft: site!, savedAt: new Date().toISOString() }, "Draft saved.");
  }

  function publish() {
    if (saved?.published && !confirm("Replace the published version with this one?")) return;
    const now = new Date().toISOString();
    persist({ draft: site!, published: site!, savedAt: now, publishedAt: now }, "Published.");
  }

  function reset() {
    if (!confirm(`Reset to the original ${template!.name} template? Your changes stay undoable until you leave.`)) return;
    update(() => defaultSite(template!, officeName));
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(site, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${slug}-${(site!.brand.name || "office").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function importJson(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const result = parseSite(await file.text());
    if (typeof result === "string") {
      setStatus(result);
      return;
    }
    if (!confirm("Replace everything in the editor with the imported file? You can undo this.")) return;
    update(() => ({ ...result, template: slug }));
    setStatus("Imported. Save or publish to keep it.");
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Link href={DASHBOARD_PATH} className={ICON_BTN} aria-label="Back to the dashboard">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="min-w-0">
            <h1 className="truncate text-[20px] font-bold tracking-[-0.3px]">Customize {template.name}</h1>
            <p className="text-[13px] text-graphite">
              {officeName}
              {saved?.publishedAt
                ? ` · published ${new Date(saved.publishedAt).toLocaleString()}`
                : " · not published yet"}
              {dirty && " · unsaved changes"}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={SMALL_BTN} onClick={undo} disabled={!canUndo}>
            <Undo2 className="h-3.5 w-3.5" /> Undo
          </button>
          <button type="button" className={SMALL_BTN} onClick={reset}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button type="button" className={SMALL_BTN} onClick={exportJson}>
            <Download className="h-3.5 w-3.5" /> Export
          </button>
          <button type="button" className={SMALL_BTN} onClick={() => importRef.current?.click()}>
            <Upload className="h-3.5 w-3.5" /> Import
          </button>
          <input ref={importRef} type="file" accept="application/json,.json" hidden onChange={importJson} />
          <button
            type="button"
            onClick={saveDraft}
            className="inline-flex h-9 items-center rounded-[6px] border border-line px-4 text-[13px] font-semibold hover:border-marker"
          >
            Save draft
          </button>
          <button
            type="button"
            onClick={publish}
            className="inline-flex h-9 items-center rounded-[6px] bg-marker px-4 text-[13px] font-semibold text-black hover:bg-amber"
          >
            Publish
          </button>
        </div>
      </div>
      {status && (
        <p role="status" className="text-[13px] font-medium text-marker">
          {status}
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-[400px_minmax(0,1fr)]">
        <div className="flex flex-col gap-4 rounded-[10px] border border-rule bg-sheet p-4 lg:max-h-[calc(100vh-170px)] lg:overflow-y-auto">
          <div role="tablist" className="flex gap-1 rounded-[8px] bg-paper p-1">
            {(["brand", "sections", "fields"] as Tab[]).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={cn(
                  "h-8 flex-1 rounded-[6px] text-[13px] font-semibold",
                  tab === t ? "bg-marker text-black" : "text-graphite hover:text-ink"
                )}
              >
                {t === "fields" ? "Setup fields" : t === "brand" ? "Brand" : "Sections"}
              </button>
            ))}
          </div>

          {tab === "brand" && <BrandPanel brand={site.brand} setBrand={setBrand} />}
          {tab === "sections" && (
            <SectionsPanel
              sections={site.sections}
              open={openSection}
              setOpen={setOpenSection}
              setSection={setSection}
              setSections={(fn) => update((s) => ({ ...s, sections: fn(s.sections) }))}
            />
          )}
          {tab === "fields" && (
            <FieldsPanel fields={site.fields} setFields={(fn) => update((s) => ({ ...s, fields: fn(s.fields) }))} />
          )}
        </div>

        <div className="flex flex-col gap-2 lg:sticky lg:top-[84px] lg:self-start">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-semibold text-graphite">Live preview</p>
            <div className="flex gap-1">
              <button type="button" aria-pressed={!narrow} onClick={() => setNarrow(false)} className={cn(ICON_BTN, !narrow && "text-marker")} aria-label="Desktop preview">
                <Monitor className="h-4 w-4" />
              </button>
              <button type="button" aria-pressed={narrow} onClick={() => setNarrow(true)} className={cn(ICON_BTN, narrow && "text-marker")} aria-label="Phone preview">
                <Smartphone className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div
            className={cn(
              "mx-auto w-full overflow-y-auto rounded-[10px] border border-line lg:h-[calc(100vh-200px)]",
              narrow && "max-w-[390px]"
            )}
          >
            <SitePreview site={site} narrow={narrow} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Labeled({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      <span className={LABEL}>{label}</span>
      {children}
    </label>
  );
}

function BrandPanel({ brand, setBrand }: { brand: Brand; setBrand: (p: Partial<Brand>) => void }) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className={LABEL}>Style preset</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {(Object.keys(PRESETS) as PresetId[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setBrand({ ...PRESETS[p].brand, preset: p })}
              className={cn(
                "h-8 rounded-[6px] border px-3 text-[13px] font-semibold",
                brand.preset === p ? "border-marker text-marker" : "border-line text-ink hover:border-graphite"
              )}
            >
              {PRESETS[p].label}
            </button>
          ))}
        </div>
      </div>
      <Labeled label="Office name">
        <input className={INPUT} value={brand.name} onChange={(e) => setBrand({ name: e.target.value })} />
      </Labeled>
      <Labeled label="Tagline">
        <input className={INPUT} value={brand.tagline} onChange={(e) => setBrand({ tagline: e.target.value })} />
      </Labeled>
      <div className="flex flex-col gap-1.5">
        <span className={LABEL}>Logo</span>
        <div className="flex gap-2">
          <input
            className={INPUT}
            placeholder="Paste an image link"
            value={brand.logo.startsWith("data:") ? "Uploaded image" : brand.logo}
            readOnly={brand.logo.startsWith("data:")}
            onChange={(e) => setBrand({ logo: e.target.value })}
          />
          <label className={cn(SMALL_BTN, "h-10 cursor-pointer")}>
            <Upload className="h-3.5 w-3.5" /> Upload
            <input type="file" accept="image/*" hidden onChange={(e) => readImage(e, (logo) => setBrand({ logo }))} />
          </label>
          {brand.logo && (
            <button type="button" className={ICON_BTN} aria-label="Remove logo" onClick={() => setBrand({ logo: "" })}>
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className={LABEL}>Accent colour</span>
        <div className="flex flex-wrap items-center gap-1.5">
          {SWATCHES.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Use ${c}`}
              onClick={() => setBrand({ accent: c })}
              className={cn("size-7 rounded-full border-2 ring-1 ring-line", brand.accent === c ? "border-ink" : "border-transparent")}
              style={{ background: c }}
            />
          ))}
          <input
            type="color"
            aria-label="Pick any colour"
            value={brand.accent}
            onChange={(e) => setBrand({ accent: e.target.value })}
            className="size-8 cursor-pointer rounded-[6px] border border-line bg-transparent"
          />
          <input
            className={cn(INPUT, "w-24 font-mono")}
            value={brand.accent}
            onChange={(e) => /^#[0-9a-f]{6}$/i.test(e.target.value) && setBrand({ accent: e.target.value })}
            aria-label="Hex colour"
          />
        </div>
      </div>
      <Labeled label="Fonts">
        <select className={INPUT} value={brand.font} onChange={(e) => setBrand({ font: e.target.value as FontId })}>
          {(Object.keys(FONTS) as FontId[]).map((f) => (
            <option key={f} value={f}>
              {FONTS[f].label}
            </option>
          ))}
        </select>
      </Labeled>
      <Labeled label={`Corners: ${brand.radius === 0 ? "sharp" : `${brand.radius}px`}`}>
        <input
          type="range"
          min={0}
          max={32}
          value={brand.radius}
          onChange={(e) => setBrand({ radius: Number(e.target.value) })}
          className="accent-[var(--color-marker)]"
        />
      </Labeled>
      <div className="flex flex-col gap-1.5">
        <span className={LABEL}>Theme</span>
        <div className="flex gap-1.5">
          {(["light", "dark"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setBrand({ mode: m })}
              className={cn(
                "h-8 flex-1 rounded-[6px] border text-[13px] font-semibold capitalize",
                brand.mode === m ? "border-marker text-marker" : "border-line text-ink"
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function SectionsPanel({
  sections,
  open,
  setOpen,
  setSection,
  setSections,
}: {
  sections: Section[];
  open: string | null;
  setOpen: (id: string | null) => void;
  setSection: (id: string, patch: Partial<Section>) => void;
  setSections: (fn: (s: Section[]) => Section[]) => void;
}) {
  const [adding, setAdding] = useState<SectionType>("custom");

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[13px] text-graphite">Turn sections on or off, reorder them, and edit their text and items.</p>
      {sections.map((s, idx) => {
        const isOpen = open === s.id;
        return (
          <div key={s.id} className={cn("rounded-[8px] border", isOpen ? "border-line" : "border-rule")}>
            <div className="flex items-center gap-1 px-2 py-1.5">
              <button
                type="button"
                className={ICON_BTN}
                aria-label={s.enabled ? `Hide ${s.title}` : `Show ${s.title}`}
                onClick={() => setSection(s.id, { enabled: !s.enabled })}
              >
                {s.enabled ? <Eye className="h-4 w-4 text-marker" /> : <EyeOff className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : s.id)}
                aria-expanded={isOpen}
                className={cn("min-w-0 flex-1 truncate text-left text-[14px] font-semibold", !s.enabled && "text-faint")}
              >
                {s.title || SECTION_INFO[s.type].label}
                <span className="ml-2 text-[11px] font-normal text-faint">{SECTION_INFO[s.type].label}</span>
              </button>
              <button type="button" className={ICON_BTN} disabled={idx === 0} aria-label="Move up" onClick={() => setSections((l) => move(l, idx, idx - 1))}>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button type="button" className={ICON_BTN} disabled={idx === sections.length - 1} aria-label="Move down" onClick={() => setSections((l) => move(l, idx, idx + 1))}>
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                className={ICON_BTN}
                aria-label={`Delete ${s.title}`}
                onClick={() => confirm(`Delete the "${s.title}" section?`) && setSections((l) => l.filter((x) => x.id !== s.id))}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
            {isOpen && <SectionEditor s={s} set={(p) => setSection(s.id, p)} />}
          </div>
        );
      })}
      <div className="mt-2 flex gap-2">
        <select className={INPUT} value={adding} onChange={(e) => setAdding(e.target.value as SectionType)} aria-label="Section type">
          {(Object.keys(SECTION_INFO) as SectionType[]).map((t) => (
            <option key={t} value={t}>
              {SECTION_INFO[t].label}
            </option>
          ))}
        </select>
        <button
          type="button"
          className={cn(SMALL_BTN, "h-10 shrink-0")}
          onClick={() => {
            const s = emptySection(adding);
            setSections((l) => [...l, s]);
            setOpen(s.id);
          }}
        >
          <Plus className="h-3.5 w-3.5" /> Add section
        </button>
      </div>
    </div>
  );
}

function SectionEditor({ s, set }: { s: Section; set: (p: Partial<Section>) => void }) {
  const info = SECTION_INFO[s.type].item;
  const setItem = (id: string, patch: Partial<Item>) => set({ items: s.items.map((i) => (i.id === id ? { ...i, ...patch } : i)) });

  return (
    <div className="flex flex-col gap-3 border-t border-rule p-3">
      <Labeled label="Heading">
        <input className={INPUT} value={s.title} onChange={(e) => set({ title: e.target.value })} />
      </Labeled>
      <Labeled label="Text">
        <textarea className={AREA} rows={3} value={s.body} onChange={(e) => set({ body: e.target.value })} />
      </Labeled>
      {info && (
        <div className="flex flex-col gap-2">
          <span className={LABEL}>Items</span>
          {s.items.map((i, idx) => (
            <div key={i.id} className="flex flex-col gap-2 rounded-[6px] bg-paper p-2.5">
              <div className="flex gap-1">
                <input className={INPUT} placeholder={info.title} aria-label={info.title} value={i.title} onChange={(e) => setItem(i.id, { title: e.target.value })} />
                <button type="button" className={ICON_BTN} disabled={idx === 0} aria-label="Move up" onClick={() => set({ items: move(s.items, idx, idx - 1) })}>
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button type="button" className={ICON_BTN} disabled={idx === s.items.length - 1} aria-label="Move down" onClick={() => set({ items: move(s.items, idx, idx + 1) })}>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button type="button" className={ICON_BTN} aria-label="Remove item" onClick={() => set({ items: s.items.filter((x) => x.id !== i.id) })}>
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <textarea className={AREA} rows={2} placeholder={info.body} aria-label={info.body} value={i.body} onChange={(e) => setItem(i.id, { body: e.target.value })} />
              <div className="flex gap-2">
                <input
                  className={INPUT}
                  placeholder={info.meta}
                  aria-label={info.meta}
                  value={i.meta.startsWith("data:") ? "Uploaded image" : i.meta}
                  readOnly={i.meta.startsWith("data:")}
                  onChange={(e) => setItem(i.id, { meta: e.target.value })}
                />
                {info.metaIsImage && (
                  <label className={cn(SMALL_BTN, "h-10 shrink-0 cursor-pointer")}>
                    <Upload className="h-3.5 w-3.5" />
                    <span className="sr-only">Upload image</span>
                    <input type="file" accept="image/*" hidden onChange={(e) => readImage(e, (meta) => setItem(i.id, { meta }))} />
                  </label>
                )}
              </div>
            </div>
          ))}
          <button
            type="button"
            className={cn(SMALL_BTN, "self-start")}
            onClick={() => set({ items: [...s.items, { id: newId("i"), title: "", body: "", meta: "" }] })}
          >
            <Plus className="h-3.5 w-3.5" /> Add item
          </button>
        </div>
      )}
    </div>
  );
}

const FIELD_TYPES: { id: TemplateFieldType; label: string }[] = [
  { id: "text", label: "Short text" },
  { id: "textarea", label: "Long text" },
  { id: "number", label: "Number" },
  { id: "select", label: "Choice" },
];

function FieldsPanel({
  fields,
  setFields,
}: {
  fields: TemplateField[];
  setFields: (fn: (f: TemplateField[]) => TemplateField[]) => void;
}) {
  const setField = (key: string, patch: Partial<TemplateField>) =>
    setFields((l) => l.map((f) => (f.key === key ? { ...f, ...patch } : f)));

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[13px] text-graphite">
        The details you fill in on the dashboard for this template. Rename them, change their type, or add your own.
      </p>
      {fields.map((f, idx) => (
        <div key={f.key} className="flex flex-col gap-2 rounded-[8px] border border-rule p-3">
          <div className="flex gap-1">
            <input className={INPUT} aria-label="Field name" value={f.label} onChange={(e) => setField(f.key, { label: e.target.value })} />
            <button type="button" className={ICON_BTN} disabled={idx === 0} aria-label="Move up" onClick={() => setFields((l) => move(l, idx, idx - 1))}>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
            <button type="button" className={ICON_BTN} disabled={idx === fields.length - 1} aria-label="Move down" onClick={() => setFields((l) => move(l, idx, idx + 1))}>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
            <button type="button" className={ICON_BTN} aria-label={`Remove ${f.label}`} onClick={() => setFields((l) => l.filter((x) => x.key !== f.key))}>
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <select className={INPUT} aria-label="Field type" value={f.type} onChange={(e) => setField(f.key, { type: e.target.value as TemplateFieldType })}>
              {FIELD_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
            <label className="flex shrink-0 items-center gap-1.5 text-[13px] text-graphite">
              <input type="checkbox" checked={!!f.required} onChange={(e) => setField(f.key, { required: e.target.checked })} className="accent-[var(--color-marker)]" />
              Required
            </label>
          </div>
          {f.type === "select" ? (
            <input
              className={INPUT}
              placeholder="Choices, separated by commas"
              aria-label="Choices"
              defaultValue={(f.options || []).join(", ")}
              onBlur={(e) => setField(f.key, { options: e.target.value.split(",").map((o) => o.trim()).filter(Boolean) })}
            />
          ) : (
            <input className={INPUT} placeholder="Placeholder text" aria-label="Placeholder" value={f.placeholder || ""} onChange={(e) => setField(f.key, { placeholder: e.target.value })} />
          )}
        </div>
      ))}
      <button
        type="button"
        className={cn(SMALL_BTN, "mt-1 self-start")}
        onClick={() =>
          setFields((l) => [...l, { key: fieldKey("New field", l.map((f) => f.key)), label: "New field", type: "text" }])
        }
      >
        <Plus className="h-3.5 w-3.5" /> Add field
      </button>
    </div>
  );
}
