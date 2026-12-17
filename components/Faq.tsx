import { ChevronDown } from "lucide-react";
import { FAQS } from "./content";
import { Section, SectionHeading } from "./ui";

/** FAQ as native <details> disclosures: accessible, works without JavaScript, no extra package. */
export default function Faq({ faqs = FAQS }: { faqs?: { q: string; a: string }[] }) {
  return (
    <Section id="faq">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" className="mb-0 sm:mb-0" />
        <div className="divide-y divide-[#ebe4d3] rounded-[26px] border border-[#ebe4d3] bg-white px-6 sm:px-8">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[16px] font-semibold text-[#17150f] [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="size-5 shrink-0 text-[#8b867b] transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 text-[15px] leading-[25px] text-[#6b665c]">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
