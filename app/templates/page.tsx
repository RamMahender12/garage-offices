import type { Metadata } from "next";
import TemplatesGallery from "@/components/TemplatesGallery";
import FinalCta from "@/components/FinalCta";
import { Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Templates",
  description:
    "Ready-made offices for schools, tutors, coaching institutes, academies, coaches, consultants, brands and creators. Pick one and start free.",
  alternates: { canonical: "/templates" },
};

export default function OfficeTemplatesPage() {
  return (
    <>
      <Section className="pt-32 sm:pt-40">
        <SectionHeading
          eyebrow="Templates"
          title="Templates for everything you run"
          body="One office holds as many templates as you need: a school, tutor batches, a community and more. Each one adds the channels, classes, events and sample offers it needs. Everything can be changed later."
        />
        <TemplatesGallery />
      </Section>
      <FinalCta title="Don't see your kind of organisation?" body="Start with a blank office and build it your way, or talk to us and we'll help you set it up." />
    </>
  );
}
