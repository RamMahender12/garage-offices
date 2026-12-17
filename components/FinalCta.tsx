import { ArrowRight } from "lucide-react";
import { startFreeHref, TALK_HREF } from "@/lib/links";
import { ButtonLink, Section } from "./ui";

export default function FinalCta({
  title = "Open your office today",
  body = "Sign in with Garage, add templates for what you run and share your link. It's free to start.",
  template,
}: {
  title?: string;
  body?: string;
  /** Template slug to add to the office. */
  template?: string;
}) {
  return (
    <Section className="pt-0 sm:pt-0">
      <div className="relative overflow-hidden rounded-[30px] bg-[#17150f] px-6 py-12 text-white sm:px-14 sm:py-16">
        <div className="pointer-events-none absolute -right-24 -top-24 size-[360px] rounded-full bg-[#f2c230]/25 blur-[100px]" />
        <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-[620px] flex-col gap-3">
            <h2 className="text-[30px] font-bold leading-[1.1] tracking-[-1px] sm:text-[42px]">{title}</h2>
            <p className="text-[16px] leading-[26px] text-white/70 sm:text-[18px]">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={startFreeHref({ template })} variant="gold" size="lg">
              Start for free <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href={TALK_HREF} size="lg" className="border border-white/20 bg-transparent hover:bg-white/10">
              Talk to us
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
