import { ArrowRight } from "lucide-react";
import { startFreeHref, TALK_HREF } from "@/lib/links";
import { ButtonLink, Container } from "./ui";

/** The last page of the notebook: one line to write, one action in the margin. */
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
    <section className="ruled margin-rule relative border-t border-rule py-20 [--margin:8px] sm:py-28 sm:[--margin:56px] lg:[--margin:88px]">
      <Container className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-[720px] flex-col gap-5">
          <h2 className="text-balance text-[38px] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[60px]">{title}</h2>
          <p className="max-w-[56ch] text-[17px] leading-[32px] text-graphite sm:text-[19px]">{body}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <ButtonLink href={startFreeHref({ template })} size="lg">
            Start for free <ArrowRight className="size-4" />
          </ButtonLink>
          <ButtonLink href={TALK_HREF} variant="ghost" size="lg" className="px-0">
            Talk to us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
