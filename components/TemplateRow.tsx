import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { TEMPLATE_CATEGORIES, type OfficeTemplate } from "@/lib/templates";
import { TemplateIcon } from "./TemplateIcon";
import { Stamp } from "./ui";

/** Templates as a ruled list; wrap rows in <TemplateRows>. */
export function TemplateRows({ children }: { children: ReactNode }) {
  return <ul className="border-t border-line">{children}</ul>;
}

/** One template written as a row: icon, name and tagline, what it sets up, and its category stamp. */
export function TemplateRow({ template }: { template: OfficeTemplate }) {
  const category = TEMPLATE_CATEGORIES.find((c) => c.id === template.category)?.label;
  return (
    <li>
      <Link
        href={`/templates/${template.slug}`}
        className="group grid grid-cols-[40px_minmax(0,1fr)] items-center gap-x-5 gap-y-2 border-b border-dashed border-rule py-6 transition-colors hover:bg-sheet/60 md:grid-cols-[40px_minmax(0,1.1fr)_minmax(0,1fr)_auto]"
      >
        <TemplateIcon name={template.icon} accent={template.accent} />
        <div className="min-w-0">
          <h3 className="flex items-center gap-1.5 text-[18px] font-semibold text-ink">
            {template.name}
            <ArrowUpRight className="size-4 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-marker" />
          </h3>
          <p className="text-[14px] leading-[22px] text-graphite">{template.tagline}</p>
        </div>
        <p className="col-start-2 text-[13px] leading-[20px] text-faint md:col-start-auto">
          {template.includes
            .slice(0, 3)
            .map((i) => i.title)
            .join(" · ")}
        </p>
        {category && (
          <span className="col-start-2 md:col-start-auto md:justify-self-end">
            <Stamp>{category}</Stamp>
          </span>
        )}
      </Link>
    </li>
  );
}
