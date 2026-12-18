import { ChevronDown } from "lucide-react";
import { FAQS } from "./content";
import { Section, SectionHeading } from "./ui";

/** FAQ as native <details> disclosures: accessible, works without JavaScript, no extra package. */
export default function Faq({ faqs = FAQS }: { faqs?: { q: string; a: string }[] }) {
  return (
    <Section id="faq">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" className="mb-0 sm:mb-0" />
        <div className="divide-y divide-rule rounded-[12px] border border-rule bg-sheet px-6 sm:px-8">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[16px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="size-5 shrink-0 text-faint transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 text-[15px] leading-[25px] text-graphite">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
