import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TEMPLATE_CATEGORIES, type OfficeTemplate } from "@/lib/templates";
import { TemplateIcon } from "./TemplateIcon";

export function TemplateCard({ template }: { template: OfficeTemplate }) {
  const category = TEMPLATE_CATEGORIES.find((c) => c.id === template.category)?.label;
  return (
    <Link
      href={`/templates/${template.slug}`}
      className="group flex h-full flex-col gap-5 rounded-[24px] border border-[#ebe4d3] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#d9d1bd] hover:shadow-[0_20px_50px_-25px_rgba(23,21,15,0.35)]"
    >
      <div className="flex items-start justify-between gap-3">
        <TemplateIcon name={template.icon} accent={template.accent} />
        <span className="rounded-full bg-[#fbf8f1] px-2.5 py-1 text-[11px] font-medium text-[#6b665c]">{category}</span>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="flex items-center gap-1.5 text-[19px] font-semibold text-[#17150f]">
          {template.name}
          <ArrowUpRight className="size-4 text-[#8b867b] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </h3>
        <p className="text-[14px] leading-[22px] text-[#6b665c]">{template.tagline}</p>
      </div>
      <ul className="mt-auto flex flex-wrap gap-1.5">
        {template.includes.slice(0, 3).map((i) => (
          <li key={i.title} className="rounded-full border border-[#ebe4d3] px-2.5 py-1 text-[12px] text-[#4a463e]">
            {i.title}
          </li>
        ))}
      </ul>
    </Link>
  );
}
