import { describe, expect, it } from "vitest";
import { createOfficePath, GARAGE_APP_URL, handoffHref, SIGN_IN_HREF, startFreeHref } from "@/lib/links";
import { OFFICE_TEMPLATES, TEMPLATE_CATEGORIES, getTemplate, templatesIn } from "@/lib/templates";

describe("startFreeHref", () => {
  it("goes through the Garage app's login, then office creation on the free plan", () => {
    const url = new URL(startFreeHref());
    expect(url.origin).toBe(new URL(GARAGE_APP_URL).origin);
    expect(url.pathname).toBe("/login");
    expect(url.searchParams.get("flow")).toBe("login");
    expect(url.searchParams.get("redirect")).toBe("/organization?plan=starter");
  });

  it("carries the chosen template into office creation", () => {
    const url = new URL(startFreeHref({ template: "school" }));
    const redirect = new URL(url.searchParams.get("redirect")!, "https://my.garage.app");
    expect(redirect.pathname).toBe("/organization");
    expect(redirect.searchParams.get("plan")).toBe("starter");
    expect(redirect.searchParams.get("template")).toBe("school");
  });

  it("sends a path, not a full URL, as the redirect (the app only follows its own paths)", () => {
    const redirect = new URL(startFreeHref({ template: "tutor" })).searchParams.get("redirect")!;
    expect(redirect.startsWith("/")).toBe(true);
    expect(redirect.startsWith("//")).toBe(false);
    expect(createOfficePath({ template: "tutor" })).toBe(redirect);
  });

  it("signs in with the same login", () => {
    expect(SIGN_IN_HREF).toBe(`${GARAGE_APP_URL}/login?flow=login`);
  });

  it("hands the popup's session to the app in the hash, keeping where the link was going", () => {
    const next = new URL(startFreeHref({ template: "school" }));
    const url = new URL(handoffHref("tok.en", `${next.pathname}${next.search}`, "org1"));
    expect(`${url.origin}${url.pathname}`).toBe(`${GARAGE_APP_URL}/handoff`);
    expect(url.search).toBe("");
    const hash = new URLSearchParams(url.hash.slice(1));
    expect(hash.get("token")).toBe("tok.en");
    expect(hash.get("org")).toBe("org1");
    expect(hash.get("next")).toBe(`${next.pathname}${next.search}`);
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
