import { CreditCard, GraduationCap, MessagesSquare, Users, Video, Wallet } from "lucide-react";
import { PILLARS, REPLACES, STEPS, WHAT_IS } from "./content";
import { Container, Section, SectionHeading } from "./ui";

const POINT_ICONS = [Users, Video, CreditCard, Wallet];
const PILLAR_ICONS = { teach: GraduationCap, community: MessagesSquare, sell: Wallet } as const;

/** What an office is: four lines written on the rule. */
export function WhatIs() {
  return (
    <Section id="what" className="border-t border-rule">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeading title={WHAT_IS.title} body={WHAT_IS.body} className="mb-0 sm:mb-0" />
        <ul className="border-t border-rule">
          {WHAT_IS.points.map((p, i) => {
            const Icon = POINT_ICONS[i];
            return (
              <li key={p.title} className="grid grid-cols-[40px_1fr] gap-4 border-b border-rule py-6 sm:grid-cols-[40px_220px_1fr]">
                <Icon aria-hidden="true" className="mt-0.5 size-6 text-marker" />
                <h3 className="text-[18px] font-semibold text-ink">{p.title}</h3>
                <p className="col-start-2 text-[15px] leading-[26px] text-graphite sm:col-start-3">{p.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

/** Teach, connect, earn as one ruled timetable, and the tools an office crosses out. */
export function Pillars() {
  return (
    <section className="ruled border-y border-rule py-16 sm:py-24">
      <Container>
        <h2 className="max-w-[760px] text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[46px]">
          Everything your organisation needs, in one office
        </h2>
        <div className="mt-12 grid border-y border-line md:grid-cols-3">
          {PILLARS.map((p, i) => {
            const Icon = PILLAR_ICONS[p.id];
            return (
              <div
                key={p.id}
                className={`flex flex-col gap-4 py-8 md:px-8 ${i > 0 ? "border-t border-line md:border-t-0 md:border-l" : "md:pl-0"}`}
              >
                <div className="flex items-center gap-3">
                  <Icon aria-hidden="true" className="size-6 text-marker" />
                  <h3 className="text-[26px] font-bold tracking-[-0.02em]">{p.title}</h3>
                </div>
                <p className="text-[16px] leading-[28px] text-graphite">{p.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[280px_1fr]">
          <p className="font-hand text-[26px] leading-[32px] text-marker">One office replaces all of this:</p>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {REPLACES.map((r) => (
              <li
                key={r}
                className="flex h-12 items-center border-b border-dashed border-rule text-[16px] text-faint line-through decoration-marker decoration-2"
              >
                {r}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** Four steps down the margin. The numbers carry the order. */
export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionHeading title="Open your office in four steps" />
      <ol className="margin-rule relative grid gap-0 [--margin:19px] [--margin-color:var(--color-line)]">
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative grid grid-cols-[40px_1fr] gap-6 pb-10 last:pb-0 sm:grid-cols-[40px_260px_1fr]">
            <span className="relative z-10 flex size-10 items-center justify-center rounded-full bg-marker font-mono text-[15px] font-bold text-black">
              {i + 1}
            </span>
            <h3 className="pt-2 text-[20px] font-semibold text-ink">{s.title}</h3>
            <p className="col-start-2 text-[15px] leading-[26px] text-graphite sm:col-start-3 sm:pt-2">{s.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
