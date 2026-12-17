/**
 * The templates added to each office and their basic setup fields. One office holds many templates (a school can run
 * a tutor batch and a community too); a template isn't an office.
 *
 * The Garage API has nowhere to keep them yet, so they live in this browser, per office.
 * ponytail: localStorage, so they don't follow the founder to another browser; move to the API once it stores them.
 */
const KEY = "garage_offices_templates";
const FIELDS_KEY = "garage_offices_template_fields";
export const OFFICE_TEMPLATES_CHANGED = "garage-offices:templates";

type Store = Record<string, string[] | string>;
export type TemplateFieldValues = Record<string, string>;
type FieldsStore = Record<string, Record<string, TemplateFieldValues>>;

function hasStorage() {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

function notify() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OFFICE_TEMPLATES_CHANGED));
}

function read(): Store {
  if (!hasStorage()) return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

function readFields(): FieldsStore {
  if (!hasStorage()) return {};
  try {
    return JSON.parse(localStorage.getItem(FIELDS_KEY) || "{}");
  } catch {
    return {};
  }
}

/** Slugs of the templates added to an office, oldest first. (An earlier version kept one slug per office.) */
export function officeTemplates(orgId: string): string[] {
  const v = read()[orgId];
  return Array.isArray(v) ? v : v ? [v] : [];
}

export function setOfficeTemplates(orgId: string, slugs: string[]) {
  if (!hasStorage()) return;
  localStorage.setItem(KEY, JSON.stringify({ ...read(), [orgId]: [...new Set(slugs)] }));
  notify();
}

export function addOfficeTemplate(orgId: string, slug: string) {
  setOfficeTemplates(orgId, [...officeTemplates(orgId), slug]);
}

/** Saved basic field values for one template in an office. */
export function officeTemplateFields(orgId: string, slug: string): TemplateFieldValues {
  return readFields()[orgId]?.[slug] ?? {};
}

export function setOfficeTemplateFields(orgId: string, slug: string, values: TemplateFieldValues) {
  if (!hasStorage()) return;
  const all = readFields();
  localStorage.setItem(
    FIELDS_KEY,
    JSON.stringify({
      ...all,
      [orgId]: {
        ...(all[orgId] || {}),
        [slug]: values,
      },
    })
  );
  notify();
}

export function removeOfficeTemplate(orgId: string, slug: string) {
  if (!hasStorage()) return;
  const nextSlugs = officeTemplates(orgId).filter((s) => s !== slug);
  localStorage.setItem(KEY, JSON.stringify({ ...read(), [orgId]: nextSlugs }));
  const all = readFields();
  if (all[orgId]?.[slug]) {
    const { [slug]: _, ...restOrg } = all[orgId];
    void _;
    localStorage.setItem(FIELDS_KEY, JSON.stringify({ ...all, [orgId]: restOrg }));
  }
  notify();
}
