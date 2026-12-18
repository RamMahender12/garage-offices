import { describe, expect, it } from "vitest";
import { BLANK_TEMPLATE, getTemplate } from "@/lib/templates";
import { defaultSite, fieldKey, onColor, parseSite } from "@/lib/template-customization";

const tutor = getTemplate("tutor")!;

describe("defaultSite", () => {
  it("starts from the template's own content and never invents testimonials or team", () => {
    const site = defaultSite(tutor, "Vidya Coaching");
    expect(site.brand.name).toBe("Vidya Coaching");
    expect(site.fields).toEqual(tutor.fields);
    expect(site.fields).not.toBe(tutor.fields);
    const items = site.sections.flatMap((s) => s.items).map((i) => i.title);
    for (const o of tutor.sampleOffers) expect(items).toContain(o.name);
    for (const t of ["testimonials", "team"]) {
      const s = site.sections.find((x) => x.type === t)!;
      expect(s.items).toEqual([]);
      expect(s.enabled).toBe(false);
    }
  });

  it("works for the blank template", () => {
    expect(getTemplate("blank")).toBe(BLANK_TEMPLATE);
    expect(defaultSite(BLANK_TEMPLATE, "X").sections.find((s) => s.type === "offers")!.enabled).toBe(false);
  });
});

describe("parseSite", () => {
  it("round-trips an export", () => {
    const site = defaultSite(tutor, "Vidya");
    const back = parseSite(JSON.stringify(site));
    if (typeof back === "string") throw new Error(back);
    expect(back.brand).toEqual(site.brand);
    expect(back.fields).toEqual(JSON.parse(JSON.stringify(site.fields)));
    expect(back.sections.map((s) => [s.type, s.title, s.items.length])).toEqual(
      site.sections.map((s) => [s.type, s.title, s.items.length])
    );
  });

  it("rejects files that aren't exports", () => {
    expect(typeof parseSite("not json")).toBe("string");
    expect(typeof parseSite('{"hello":1}')).toBe("string");
  });

  it("drops unknown sections and bad brand values", () => {
    const back = parseSite(
      JSON.stringify({
        version: 1,
        brand: { accent: "red", font: "comic", radius: 999, mode: "neon" },
        sections: [{ type: "script", title: "x" }, { type: "faq", title: "Q", items: [{ title: "A", evil: 1 }] }],
      })
    );
    if (typeof back === "string") throw new Error(back);
    expect(back.brand).toMatchObject({ accent: "#fbd10d", font: "geist", radius: 10, mode: "light" });
    expect(back.sections.map((s) => s.type)).toEqual(["faq"]);
    expect(Object.keys(back.sections[0].items[0]).sort()).toEqual(["body", "id", "meta", "title"]);
  });
});

it("fieldKey makes unique keys", () => {
  expect(fieldKey("Batch size", [])).toBe("batch_size");
  expect(fieldKey("Batch size", ["batch_size"])).toBe("batch_size_2");
});

it("onColor picks readable text", () => {
  expect(onColor("#fbd10d")).toBe("#0c0c0e");
  expect(onColor("#15151a")).toBe("#ffffff");
});
