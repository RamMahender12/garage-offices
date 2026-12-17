import { describe, expect, it } from "vitest";
import { SIGN_IN_HREF, startFreeHref } from "@/lib/links";
import { OFFICE_TEMPLATES, TEMPLATE_CATEGORIES, getTemplate, missingRequiredFields, templatesIn } from "@/lib/templates";

describe("startFreeHref", () => {
  it("opens this site's dashboard, not the Garage app", () => {
    expect(startFreeHref()).toBe("/dashboard");
  });

  it("carries the chosen template, to add to the office", () => {
    expect(startFreeHref({ template: "school" })).toBe("/dashboard?template=school");
  });

  it("signs in to the dashboard", () => {
    expect(SIGN_IN_HREF).toBe("/dashboard");
  });
});

describe("office templates", () => {
  it("has unique, URL-safe slugs", () => {
    const slugs = OFFICE_TEMPLATES.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("includes schools and tutors", () => {
    expect(getTemplate("school")?.category).toBe("education");
    expect(getTemplate("tutor")?.category).toBe("education");
  });

  it("gives every template enough content for its page", () => {
    for (const t of OFFICE_TEMPLATES) {
      expect(t.includes.length).toBeGreaterThanOrEqual(3);
      expect(t.sampleOffers.length).toBeGreaterThanOrEqual(1);
      expect(t.channels.length).toBeGreaterThanOrEqual(3);
      expect(t.accent).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it("defines unique basic setup fields for every template", () => {
    for (const t of OFFICE_TEMPLATES) {
      expect(t.fields.length).toBeGreaterThanOrEqual(3);
      expect(t.fields.some((f) => f.required)).toBe(true);
      const keys = t.fields.map((f) => f.key);
      expect(new Set(keys).size).toBe(keys.length);
      for (const f of t.fields) {
        if (f.type === "select") {
          expect(f.options?.length).toBeGreaterThanOrEqual(2);
        }
      }
    }
  });

  it("reports missing required basic fields", () => {
    const school = getTemplate("school")!;
    expect(missingRequiredFields(school, {}).map((f) => f.key)).toEqual(["schoolName", "board", "grades", "city"]);
    expect(
      missingRequiredFields(school, {
        schoolName: "Sunrise School",
        board: "CBSE",
        grades: "1 to 10",
        city: "Pune",
      })
    ).toEqual([]);
  });

  it("files every template under a known category", () => {
    const ids = new Set(TEMPLATE_CATEGORIES.map((c) => c.id));
    for (const t of OFFICE_TEMPLATES) expect(ids.has(t.category)).toBe(true);
    expect(templatesIn("all")).toHaveLength(OFFICE_TEMPLATES.length);
    expect(templatesIn("education").every((t) => t.category === "education")).toBe(true);
  });

  it("returns nothing for an unknown slug", () => {
    expect(getTemplate("nope")).toBeUndefined();
  });
});
