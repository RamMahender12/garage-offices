/**
 * The templates added to each office. One office holds many templates (a school can run a tutor batch and a
 * community too); a template isn't an office.
 *
 * The Garage API has nowhere to keep them yet, so they live in this browser, per office.
 * ponytail: localStorage, so they don't follow the founder to another browser; move to the API once it stores them.
 */
const KEY = "garage_offices_templates";

type Store = Record<string, string[] | string>;

function read(): Store {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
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
  localStorage.setItem(KEY, JSON.stringify({ ...read(), [orgId]: [...new Set(slugs)] }));
}

export function addOfficeTemplate(orgId: string, slug: string) {
  setOfficeTemplates(orgId, [...officeTemplates(orgId), slug]);
}
