/**
 * A founder's customized version of one template in one office: brand, sections, content and setup fields.
 * Kept as a draft plus the last published copy, per office and template.
 *
 * ponytail: localStorage, like lib/office-templates.ts; move to the API once it stores customizations. Uploaded
 * images are kept as data URLs, so a few large images can fill the ~5 MB browser quota (save reports it).
 */
import type { OfficeTemplate, TemplateField, TemplateFieldType } from "./templates";

const KEY = "garage_offices_customizations";
export const CUSTOMIZATION_CHANGED = "garage-offices:customization";

export type FontId = "geist" | "grotesk" | "serif" | "soft" | "hand" | "mono";
export type Mode = "light" | "dark";
export type PresetId = "clean" | "bold" | "notebook" | "classic" | "soft";

export type SectionType =
  | "hero"
  | "about"
  | "offers"
  | "schedule"
  | "events"
  | "store"
  | "fees"
  | "includes"
  | "channels"
  | "testimonials"
  | "faq"
  | "team"
  | "gallery"
  | "contact"
  | "custom";

/** One row in a section. What each part means depends on the section, see SECTION_INFO. */
export interface Item {
  id: string;
  title: string;
  body: string;
  meta: string;
}

export interface Section {
  id: string;
  type: SectionType;
  enabled: boolean;
  title: string;
  body: string;
  items: Item[];
}

export interface Brand {
  name: string;
  tagline: string;
  /** Image URL or data URL. */
  logo: string;
  accent: string;
  font: FontId;
  /** Corner radius in px. */
  radius: number;
  mode: Mode;
  preset: PresetId | "custom";
}

export interface Site {
  version: 1;
  template: string;
  brand: Brand;
  sections: Section[];
  fields: TemplateField[];
}

export interface Saved {
  draft: Site;
  published?: Site;
  savedAt?: string;
  publishedAt?: string;
}

/** Editor labels for each section: its default heading and what an item's three parts are called. */
export const SECTION_INFO: Record<
  SectionType,
  { label: string; item?: { title: string; body: string; meta: string; metaIsImage?: boolean } }
> = {
  hero: { label: "Hero" },
  about: { label: "About" },
  offers: { label: "Classes & courses", item: { title: "Name", body: "Type or details", meta: "Price" } },
  schedule: { label: "Batches & timetable", item: { title: "Batch or class", body: "Details", meta: "Time" } },
  events: { label: "Events", item: { title: "Event", body: "Details", meta: "Date" } },
  store: { label: "Store", item: { title: "Product", body: "Details", meta: "Price" } },
  fees: { label: "Fees", item: { title: "Plan", body: "What's included", meta: "Amount" } },
  includes: { label: "What you get", item: { title: "Feature", body: "Description", meta: "Tag" } },
  channels: { label: "Community channels", item: { title: "Channel", body: "What it's for", meta: "Tag" } },
  testimonials: { label: "Testimonials", item: { title: "Name", body: "Quote", meta: "Role" } },
  faq: { label: "FAQ", item: { title: "Question", body: "Answer", meta: "Tag" } },
  team: { label: "Team", item: { title: "Name", body: "Bio", meta: "Photo URL", metaIsImage: true } },
  gallery: { label: "Gallery", item: { title: "Caption", body: "Description", meta: "Image URL", metaIsImage: true } },
  contact: { label: "Contact", item: { title: "Label", body: "Value", meta: "Link" } },
  custom: { label: "Custom section", item: { title: "Title", body: "Text", meta: "Tag" } },
};

export const FONTS: Record<FontId, { label: string; heading: string; body: string }> = {
  geist: { label: "Geist", heading: "var(--font-geist)", body: "var(--font-geist)" },
  grotesk: { label: "Space Grotesk + Geist", heading: "var(--font-grotesk)", body: "var(--font-geist)" },
  serif: { label: "Fraunces + Geist", heading: "var(--font-fraunces)", body: "var(--font-geist)" },
  soft: { label: "Nunito", heading: "var(--font-nunito)", body: "var(--font-nunito)" },
  hand: { label: "Kalam + Geist", heading: "var(--font-kalam)", body: "var(--font-geist)" },
  mono: { label: "Geist Mono + Geist", heading: "var(--font-geist-mono)", body: "var(--font-geist)" },
};

export const PRESETS: Record<PresetId, { label: string; brand: Pick<Brand, "font" | "radius" | "mode"> }> = {
  clean: { label: "Clean", brand: { font: "geist", radius: 10, mode: "light" } },
  bold: { label: "Bold", brand: { font: "grotesk", radius: 0, mode: "dark" } },
  notebook: { label: "Notebook", brand: { font: "hand", radius: 6, mode: "dark" } },
  classic: { label: "Classic", brand: { font: "serif", radius: 4, mode: "light" } },
  soft: { label: "Soft", brand: { font: "soft", radius: 22, mode: "light" } },
};

let counter = 0;
export function newId(prefix = "x") {
  counter += 1;
  return `${prefix}${Date.now().toString(36)}${counter}`;
}

const item = (title: string, body = "", meta = ""): Item => ({ id: newId("i"), title, body, meta });
const section = (type: SectionType, enabled: boolean, title: string, body = "", items: Item[] = []): Section => ({
  id: newId("s"),
  type,
  enabled,
  title,
  body,
  items,
});

export function emptySection(type: SectionType): Section {
  return section(type, true, SECTION_INFO[type].label);
}

/** The starting site for a template: its own offers, channels and features; nothing invented. */
export function defaultSite(template: OfficeTemplate, officeName: string): Site {
  const offers = template.sampleOffers.map((o) => item(o.name, o.type, o.price));
  const isStore = (o: Item) => /product|shop|merch|kit/i.test(o.body);
  return {
    version: 1,
    template: template.slug,
    brand: { name: officeName, tagline: template.tagline, logo: "", accent: template.accent, ...PRESETS.clean.brand, preset: "clean" },
    sections: [
      section("hero", true, officeName, template.description),
      section("about", true, "About us", ""),
      section("offers", offers.length > 0, "Classes & courses", "", offers.filter((o) => !isStore(o))),
      section("schedule", !!template.preview.live, "Batches & timetable", "", template.preview.live ? [item(template.preview.live, "", "")] : []),
      section("events", !!template.preview.event, "Upcoming events", "", template.preview.event ? [item(template.preview.event)] : []),
      section("store", offers.some(isStore), "Store", "", offers.filter(isStore)),
      section("fees", false, "Fees", ""),
      section("includes", template.includes.length > 0, "What you get", "", template.includes.map((i) => item(i.title, i.body))),
      section("channels", template.channels.length > 0, "Join the community", "", template.channels.map((c) => item(c))),
      // Testimonials and team start empty: real ones come from the founder, never from us.
      section("testimonials", false, "What people say", ""),
      section("faq", false, "Questions", ""),
      section("team", false, "Our team", ""),
      section("gallery", false, "Gallery", ""),
      section("contact", true, "Contact", "Reach us any time.", []),
    ],
    fields: template.fields.map((f) => ({ ...f })),
  };
}

function hasStorage() {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

function readAll(): Record<string, Saved> {
  if (!hasStorage()) return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

const keyOf = (orgId: string, slug: string) => `${orgId}:${slug}`;

export function loadSaved(orgId: string, slug: string): Saved | undefined {
  return readAll()[keyOf(orgId, slug)];
}

/** Writes one office template's customization; `undefined` removes it. Throws if the browser quota is full. */
export function writeSaved(orgId: string, slug: string, saved: Saved | undefined) {
  if (!hasStorage()) return;
  const all = readAll();
  if (saved) all[keyOf(orgId, slug)] = saved;
  else delete all[keyOf(orgId, slug)];
  localStorage.setItem(KEY, JSON.stringify(all));
  window.dispatchEvent(new Event(CUSTOMIZATION_CHANGED));
}

/** Template fields as customized for this office, or the template's own. */
export function customizedFields(orgId: string, template: OfficeTemplate): TemplateField[] {
  const saved = loadSaved(orgId, template.slug);
  return (saved?.published ?? saved?.draft)?.fields ?? template.fields;
}

const SECTION_TYPES = Object.keys(SECTION_INFO) as SectionType[];
const FIELD_TYPES: TemplateFieldType[] = ["text", "textarea", "number", "select"];
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const str = (v: unknown, max = 5000) => (typeof v === "string" ? v.slice(0, max) : "");

/**
 * Checks an imported JSON file and rebuilds a clean Site from it, dropping unknown keys.
 * Returns an error message instead when the file isn't a site export.
 */
export function parseSite(text: string): Site | string {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return "That file isn't valid JSON.";
  }
  if (!isObj(raw) || raw.version !== 1 || !isObj(raw.brand) || !Array.isArray(raw.sections)) {
    return "That file isn't a Garage Offices template export.";
  }
  const b = raw.brand;
  const font = (Object.keys(FONTS) as FontId[]).includes(b.font as FontId) ? (b.font as FontId) : "geist";
  const preset = [...Object.keys(PRESETS), "custom"].includes(b.preset as string) ? (b.preset as Brand["preset"]) : "custom";
  const accent = /^#[0-9a-f]{6}$/i.test(str(b.accent)) ? str(b.accent) : "#fbd10d";
  const radius = typeof b.radius === "number" && b.radius >= 0 && b.radius <= 40 ? b.radius : 10;
  const sections: Section[] = [];
  for (const s of raw.sections) {
    if (!isObj(s) || !SECTION_TYPES.includes(s.type as SectionType)) continue;
    sections.push({
      id: newId("s"),
      type: s.type as SectionType,
      enabled: s.enabled !== false,
      title: str(s.title, 200),
      body: str(s.body),
      items: (Array.isArray(s.items) ? s.items : [])
        .filter(isObj)
        .map((i) => ({ id: newId("i"), title: str(i.title, 300), body: str(i.body), meta: str(i.meta, 400_000) })),
    });
  }
  const fields: TemplateField[] = (Array.isArray(raw.fields) ? raw.fields : [])
    .filter(isObj)
    .filter((f) => str(f.key) && FIELD_TYPES.includes(f.type as TemplateFieldType))
    .map((f) => ({
      key: str(f.key, 80),
      label: str(f.label, 200) || str(f.key, 80),
      type: f.type as TemplateFieldType,
      required: f.required === true,
      placeholder: str(f.placeholder, 200) || undefined,
      helperText: str(f.helperText, 300) || undefined,
      options: Array.isArray(f.options) ? f.options.map((o) => str(o, 200)).filter(Boolean) : undefined,
    }));
  return {
    version: 1,
    template: str(raw.template, 80),
    brand: {
      name: str(b.name, 200),
      tagline: str(b.tagline, 300),
      logo: str(b.logo, 400_000),
      accent,
      font,
      radius,
      mode: b.mode === "dark" ? "dark" : "light",
      preset,
    },
    sections,
    fields,
  };
}

/** A field key made from its label, unique among `taken`. */
export function fieldKey(label: string, taken: string[]): string {
  const base = label.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "field";
  let key = base;
  for (let n = 2; taken.includes(key); n++) key = `${base}_${n}`;
  return key;
}

/** Readable text colour on `hex`. */
export function onColor(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? "#0c0c0e" : "#ffffff";
}
