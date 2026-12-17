import type { MetadataRoute } from "next";
import { OFFICE_TEMPLATES } from "@/lib/templates";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://offices.garage.app").replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/templates", "/pricing", "/investors"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const templates = OFFICE_TEMPLATES.map((t) => ({
    url: `${SITE_URL}/templates/${t.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  return [...pages, ...templates];
}
