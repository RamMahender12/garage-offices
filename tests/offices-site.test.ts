import { describe, expect, it } from "vitest";
import { createOfficePath, GARAGE_APP_URL, SIGN_IN_HREF, startFreeHref, verifyHref } from "@/lib/links";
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

  it("opens the app's code page with the email and where the link was going", () => {
    const url = new URL(verifyHref("a@b.co", startFreeHref({ template: "school" })));
    expect(`${url.origin}${url.pathname}`).toBe(`${GARAGE_APP_URL}/verify`);
    expect(url.searchParams.get("email")).toBe("a@b.co");
    expect(url.searchParams.get("redirect")).toBe(createOfficePath({ template: "school" }));
    expect(url.searchParams.has("flow")).toBe(false);
    expect(new URL(verifyHref("a@b.co", SIGN_IN_HREF)).search).toBe("?email=a%40b.co");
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
