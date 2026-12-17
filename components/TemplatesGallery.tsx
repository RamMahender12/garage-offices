"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { TEMPLATE_CATEGORIES, templatesIn, type TemplateCategory } from "@/lib/templates";
import { TemplateCard } from "./TemplateCard";

/** All templates, filterable by category. */
export default function TemplatesGallery() {
  const [category, setCategory] = useState<TemplateCategory | "all">("all");
  const filters: { id: TemplateCategory | "all"; label: string }[] = [{ id: "all", label: "All" }, ...TEMPLATE_CATEGORIES];
  const shown = templatesIn(category);

  return (
    <div className="flex flex-col gap-8">
      <div role="tablist" aria-label="Template categories" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={category === f.id}
            onClick={() => setCategory(f.id)}
            className={cn(
              "rounded-full px-4 py-2 text-[14px] font-medium transition-colors",
              category === f.id
                ? "bg-[#17150f] text-white"
                : "border border-[#ebe4d3] bg-white text-[#4a463e] hover:border-[#d9d1bd]"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((t) => (
          <TemplateCard key={t.slug} template={t} />
        ))}
      </div>
    </div>
  );
}
