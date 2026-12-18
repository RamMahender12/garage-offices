import { ArrowRight } from "lucide-react";
import { OFFICE_TEMPLATES } from "@/lib/templates";
import { TemplateRow, TemplateRows } from "./TemplateRow";
import { ButtonLink, Section, SectionHeading } from "./ui";

/** Landing-page section: the first six templates and a link to all of them. */
export default function TemplatesShowcase() {
  return (
    <Section id="templates" className="ruled">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Templates"
          title="Templates made for what you run"
          body="Schools, tutors, coaching institutes, academies, coaches and brands each get channels, classes and sample offers set up for how they work."
          className="mb-0 sm:mb-0"
        />
        <ButtonLink href="/templates" variant="outline" className="mb-1">
          All templates <ArrowRight className="size-4" />
        </ButtonLink>
      </div>
      <div className="mt-10 sm:mt-14">
        <TemplateRows>
        {OFFICE_TEMPLATES.slice(0, 6).map((t) => (
          <TemplateRow key={t.slug} template={t} />
        ))}
      </TemplateRows>
      </div>
    </Section>
  );
}
