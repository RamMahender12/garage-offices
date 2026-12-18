import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Hash } from "lucide-react";
import { OFFICE_TEMPLATES, TEMPLATE_CATEGORIES, getTemplate } from "@/lib/templates";
import { startFreeHref } from "@/lib/links";
import { TemplatePreview } from "@/components/TemplatePreview";
import { TemplateIcon } from "@/components/TemplateIcon";
import { TemplateRow, TemplateRows } from "@/components/TemplateRow";
import FinalCta from "@/components/FinalCta";
import { ButtonLink, Container, Section, SectionHeading, Stamp } from "@/components/ui";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return OFFICE_TEMPLATES.map((t) => ({ slug: t.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) return {};
  const title = `${template.name} template`;
  return {
    title,
    description: `${template.tagline}. ${template.description}`,
    alternates: { canonical: `/templates/${template.slug}` },
    openGraph: { title: `${title} · Garage Offices`, description: template.tagline, url: `/templates/${template.slug}` },
  };
}

export default async function OfficeTemplatePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) notFound();

  const category = TEMPLATE_CATEGORIES.find((c) => c.id === template.category)?.label;
  const related = OFFICE_TEMPLATES.filter((t) => t.slug !== template.slug && t.category === template.category).slice(0, 3);
  const startHref = startFreeHref({ template: template.slug });

  return (
    <>
      {/* Header */}
      <section className="ruled margin-rule relative overflow-hidden pt-32 pb-16 [--margin:8px] sm:pt-40 sm:pb-24 sm:[--margin:56px] lg:[--margin:88px]">
        <Container className="relative">
          <Link href="/templates" className="mb-8 inline-flex items-center gap-1.5 text-[14px] font-medium text-graphite hover:text-ink">
            <ArrowLeft className="size-4" /> All templates
          </Link>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
            <div className="flex flex-col items-start gap-6">
              <div className="flex items-center gap-3">
                <TemplateIcon name={template.icon} accent={template.accent} size="lg" />
                {category && <Stamp>{category}</Stamp>}
              </div>
              <h1 className="text-[38px] font-extrabold leading-[48px] tracking-[-0.04em] text-ink sm:text-[54px] sm:leading-[64px]">
                {template.name} template
              </h1>
              <p className="text-[20px] font-medium leading-[32px] text-ink">{template.tagline}</p>
              <p className="max-w-[560px] text-[16px] leading-[32px] text-graphite sm:text-[17px]">{template.description}</p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={startHref} size="lg">
                  Use this template, free <ArrowRight className="size-4" />
                </ButtonLink>
                <ButtonLink href="/pricing" variant="outline" size="lg">
                  See pricing
                </ButtonLink>
              </div>
              <p className="text-[13px] text-faint">Sign in with your Garage account, or create one in the same step.</p>
            </div>
            <TemplatePreview template={template} />
          </div>
        </Container>
      </section>

      {/* Ideal for */}
      <Section className="py-12 sm:py-14">
        <div className="grid gap-4 lg:grid-cols-[280px_1fr] lg:gap-8">
          <p className="font-hand text-[26px] leading-[32px] text-marker">Ideal for:</p>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {template.idealFor.map((who) => (
              <li key={who} className="flex min-h-12 items-center gap-2 border-b border-dashed border-rule text-[15px] text-ink">
                <Check className="size-4 text-marker" /> {who}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* What's included */}
      <Section>
        <SectionHeading eyebrow="What's included" title={`The ${template.name} template comes with`} />
        <ul className="border-t border-line">
          {template.includes.map((i) => (
            <li
              key={i.title}
              className="grid gap-1 border-b border-dashed border-rule py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-8"
            >
              <h3 className="text-[17px] font-semibold text-ink">{i.title}</h3>
              <p className="text-[15px] leading-[24px] text-graphite">{i.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Channels + sample offers */}
      <Section className="pt-0 sm:pt-0">
        <div className="grid border-y border-line lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-5 py-8 lg:pr-8">
            <h3 className="text-[20px] font-bold text-ink">Channels you start with</h3>
            <ul className="border-t border-dashed border-rule">
              {template.channels.map((c) => (
                <li key={c} className="flex min-h-10 items-center gap-1.5 border-b border-dashed border-rule font-mono text-[14px] text-graphite">
                  <Hash className="size-3.5 text-faint" /> {c.replace(/^#/, "")}
                </li>
              ))}
            </ul>
            <p className="text-[13px] text-faint">Rename, add or remove channels any time.</p>
          </div>
          <div className="flex flex-col gap-5 border-t border-line py-8 lg:border-l lg:border-t-0 lg:pl-8">
            <h3 className="text-[20px] font-bold text-ink">How this office can earn</h3>
            <ul className="flex flex-col divide-y divide-dashed divide-rule border-y border-dashed border-rule">
              {template.sampleOffers.map((o) => (
                <li key={o.name} className="flex items-center justify-between gap-4 py-3.5">
                  <div className="min-w-0">
                    <p className="text-[15px] font-medium text-ink">{o.name}</p>
                    <p className="text-[13px] text-faint">{o.type}</p>
                  </div>
                  <span className="shrink-0 text-[15px] font-semibold tabular text-marker">{o.price}</span>
                </li>
              ))}
            </ul>
            <p className="text-[13px] text-faint">Example offers and prices. You set your own.</p>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section className="ruled">
          <SectionHeading title="Similar templates" />
          <TemplateRows>
            {related.map((t) => (
              <TemplateRow key={t.slug} template={t} />
            ))}
          </TemplateRows>
        </Section>
      )}

      <div className={related.length > 0 ? "pt-16 sm:pt-24" : undefined}>
        <FinalCta
          title={`Add the ${template.name} template to your office`}
          body="Sign in with Garage and add it to your office, alongside any other templates. It's free to start."
          template={template.slug}
        />
      </div>
    </>
  );
}
