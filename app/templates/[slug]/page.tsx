import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Hash } from "lucide-react";
import { OFFICE_TEMPLATES, TEMPLATE_CATEGORIES, getTemplate } from "@/lib/templates";
import { startFreeHref } from "@/lib/links";
import { TemplatePreview } from "@/components/TemplatePreview";
import { TemplateIcon } from "@/components/TemplateIcon";
import { TemplateCard } from "@/components/TemplateCard";
import FinalCta from "@/components/FinalCta";
import { ButtonLink, Card, Container, Section, SectionHeading } from "@/components/ui";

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
      <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div
          className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[720px] rounded-full opacity-40 blur-[140px]"
          style={{ backgroundColor: template.accent }}
        />
        <Container className="relative">
          <Link href="/templates" className="mb-8 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#6b665c] hover:text-[#17150f]">
            <ArrowLeft className="size-4" /> All templates
          </Link>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
            <div className="flex flex-col items-start gap-6">
              <div className="flex items-center gap-3">
                <TemplateIcon name={template.icon} accent={template.accent} size="lg" />
                <span className="rounded-full border border-[#ebe4d3] bg-white px-3 py-1 text-[12px] font-medium text-[#6b665c]">
                  {category}
                </span>
              </div>
              <h1 className="text-[38px] font-bold leading-[1.06] tracking-[-1.5px] text-[#17150f] sm:text-[54px]">
                {template.name} template
              </h1>
              <p className="text-[20px] font-medium leading-[30px] text-[#17150f]">{template.tagline}</p>
              <p className="max-w-[560px] text-[16px] leading-[27px] text-[#6b665c] sm:text-[17px]">{template.description}</p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={startHref} size="lg">
                  Use this template, free <ArrowRight className="size-4" />
                </ButtonLink>
                <ButtonLink href="/pricing" variant="outline" size="lg">
                  See pricing
                </ButtonLink>
              </div>
              <p className="text-[13px] text-[#8b867b]">Sign in with your Garage account, or create one in the same step.</p>
            </div>
            <TemplatePreview template={template} />
          </div>
        </Container>
      </section>

      {/* Ideal for */}
      <Section className="bg-white py-12 sm:py-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <p className="shrink-0 text-[14px] font-semibold uppercase tracking-[0.1em] text-[#8a6500]">Ideal for</p>
          <ul className="flex flex-wrap gap-2">
            {template.idealFor.map((who) => (
              <li key={who} className="flex items-center gap-1.5 rounded-full bg-[#fbf8f1] px-4 py-2 text-[14px] text-[#17150f]">
                <Check className="size-4 text-[#8a6500]" /> {who}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* What's included */}
      <Section>
        <SectionHeading eyebrow="What's included" title={`Your ${template.name.toLowerCase()} office comes with`} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {template.includes.map((i) => (
            <Card key={i.title} className="flex flex-col gap-2">
              <span className="mb-2 block h-1.5 w-10 rounded-full" style={{ backgroundColor: template.accent }} />
              <h3 className="text-[17px] font-semibold text-[#17150f]">{i.title}</h3>
              <p className="text-[14px] leading-[22px] text-[#6b665c]">{i.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Channels + sample offers */}
      <Section className="pt-0 sm:pt-0">
        <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="flex flex-col gap-5">
            <h3 className="text-[19px] font-semibold text-[#17150f]">Channels you start with</h3>
            <ul className="flex flex-wrap gap-2">
              {template.channels.map((c) => (
                <li key={c} className="flex items-center gap-1 rounded-full border border-[#ebe4d3] px-3 py-1.5 text-[14px] text-[#4a463e]">
                  <Hash className="size-3.5 text-[#8b867b]" /> {c.replace(/^#/, "")}
                </li>
              ))}
            </ul>
            <p className="text-[13px] text-[#8b867b]">Rename, add or remove channels any time.</p>
          </Card>
          <Card className="flex flex-col gap-5">
            <h3 className="text-[19px] font-semibold text-[#17150f]">How this office can earn</h3>
            <ul className="flex flex-col divide-y divide-[#ebe4d3]">
              {template.sampleOffers.map((o) => (
                <li key={o.name} className="flex items-center justify-between gap-4 py-3.5">
                  <div className="min-w-0">
                    <p className="text-[15px] font-medium text-[#17150f]">{o.name}</p>
                    <p className="text-[13px] text-[#8b867b]">{o.type}</p>
                  </div>
                  <span className="shrink-0 text-[15px] font-semibold text-[#17150f]">{o.price}</span>
                </li>
              ))}
            </ul>
            <p className="text-[13px] text-[#8b867b]">Example offers and prices. You set your own.</p>
          </Card>
        </div>
      </Section>

      {related.length > 0 && (
        <Section className="bg-white">
          <SectionHeading title="Similar templates" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <TemplateCard key={t.slug} template={t} />
            ))}
          </div>
        </Section>
      )}

      <div className={related.length > 0 ? "pt-16 sm:pt-24" : undefined}>
        <FinalCta
          title={`Open your ${template.name.toLowerCase()} office today`}
          body="Sign in with Garage and we'll set up this template for you. It's free to start."
          template={template.slug}
        />
      </div>
    </>
  );
}
