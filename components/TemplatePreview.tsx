import { CalendarDays, Hash, Radio, Users } from "lucide-react";
import type { OfficeTemplate } from "@/lib/templates";
import { cn } from "@/lib/utils";
import { TemplateIcon } from "./TemplateIcon";

/**
 * A static picture of an office built from a template: browser frame, channel sidebar, a live class banner and the
 * template's sample offers. Decorative (aria-hidden); the same content is written out on the page for readers.
 */
export function TemplatePreview({ template, className }: { template: OfficeTemplate; className?: string }) {
  const { accent } = template;
  return (
    <div className={cn("relative w-full", className)} aria-hidden="true">
      <div
        className="absolute -inset-4 rounded-[36px] opacity-60 blur-2xl"
        style={{ background: `radial-gradient(60% 60% at 50% 40%, ${accent}33, transparent)` }}
      />
      <div className="relative overflow-hidden rounded-[22px] border border-[#e3dccb] bg-white shadow-[0_30px_80px_-30px_rgba(23,21,15,0.35)]">
        {/* Browser bar */}
        <div className="flex items-center gap-2 border-b border-[#efe9db] bg-[#f7f3ea] px-4 py-3">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate rounded-full bg-white px-3 py-1 text-[11px] text-[#8b867b]">
            my.garage.app/{template.slug}
          </span>
        </div>

        <div className="grid grid-cols-[132px_1fr] sm:grid-cols-[160px_1fr]">
          {/* Sidebar */}
          <div className="flex flex-col gap-1 border-r border-[#efe9db] bg-[#fbf8f1] p-3">
            <div className="mb-2 flex items-center gap-2">
              <TemplateIcon name={template.icon} accent={accent} className="size-8 rounded-xl [&_svg]:size-4" />
              <span className="truncate text-[12px] font-semibold text-[#17150f]">{template.name}</span>
            </div>
            {template.channels.slice(0, 6).map((c, i) => (
              <span
                key={c}
                className={cn(
                  "flex items-center gap-1 truncate rounded-lg px-2 py-1.5 text-[11px]",
                  i === 0 ? "bg-white font-semibold text-[#17150f]" : "text-[#6b665c]"
                )}
              >
                <Hash className="size-3 shrink-0" />
                {c.replace(/^#/, "")}
              </span>
            ))}
          </div>

          {/* Main */}
          <div className="flex min-w-0 flex-col gap-3 p-4">
            <div className="flex items-center gap-3 rounded-2xl p-3 text-white" style={{ backgroundColor: accent }}>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-white/20">
                <Radio className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[12px] font-semibold">{template.preview.live}</p>
                <p className="flex items-center gap-1 text-[11px] text-white/80">
                  <Users className="size-3" /> 48 joined
                </p>
              </div>
            </div>
            {template.sampleOffers.map((o) => (
              <div key={o.name} className="flex items-center justify-between gap-3 rounded-2xl border border-[#efe9db] p-3">
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-semibold text-[#17150f]">{o.name}</p>
                  <p className="text-[11px] text-[#8b867b]">{o.type}</p>
                </div>
                <span className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold" style={{ backgroundColor: `${accent}14`, color: accent }}>
                  {o.price}
                </span>
              </div>
            ))}
            <div className="flex items-center gap-2 rounded-2xl bg-[#fbf8f1] p-3 text-[11px] text-[#6b665c]">
              <CalendarDays className="size-3.5" /> Next: {template.preview.event}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
