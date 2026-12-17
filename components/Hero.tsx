import { ArrowRight, Check } from "lucide-react";
import { getTemplate } from "@/lib/templates";
import { startFreeHref } from "@/lib/links";
import { HERO } from "./content";
import { TemplatePreview } from "./TemplatePreview";
import { ButtonLink, Container, Eyebrow } from "./ui";

export default function Hero() {
  const school = getTemplate("school")!;
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className="pointer-events-none absolute -top-48 right-[-10%] h-[560px] w-[760px] rounded-full bg-[#f2c230]/25 blur-[140px]" />
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div className="flex flex-col items-start gap-6">
          <Eyebrow>{HERO.eyebrow}</Eyebrow>
          <h1 className="text-[40px] font-bold leading-[1.04] tracking-[-1.8px] text-[#17150f] sm:text-[58px] lg:text-[66px]">
            {HERO.title}{" "}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10">{HERO.highlight}</span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-[0.32em] rounded-full bg-[#f2c230]/70 sm:bottom-2" />
            </span>
          </h1>
          <p className="max-w-[560px] text-[17px] leading-[28px] text-[#6b665c] sm:text-[19px] sm:leading-[31px]">
            {HERO.body}
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={startFreeHref()} size="lg">
              {HERO.primaryCta} <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href="/templates" variant="outline" size="lg">
              {HERO.secondaryCta}
            </ButtonLink>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {HERO.proof.map((p) => (
              <li key={p} className="flex items-center gap-2 text-[14px] text-[#4a463e]">
                <span className="flex size-5 items-center justify-center rounded-full bg-[#17150f] text-[#f2c230]">
                  <Check className="size-3" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <TemplatePreview template={school} />
          <p className="text-center text-[12px] text-[#8b867b]">Example: an office made from the School template</p>
        </div>
      </Container>
    </section>
  );
}
