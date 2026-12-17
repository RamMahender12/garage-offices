import { CreditCard, GraduationCap, MessagesSquare, Users, Video, Wallet, X } from "lucide-react";
import { PILLARS, REPLACES, STEPS, WHAT_IS } from "./content";
import { Card, Container, Section, SectionHeading } from "./ui";

const POINT_ICONS = [Users, Video, CreditCard, Wallet];
const PILLAR_ICONS = { teach: GraduationCap, community: MessagesSquare, sell: Wallet } as const;

export function WhatIs() {
  return (
    <Section id="what" className="bg-white">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <SectionHeading eyebrow={WHAT_IS.eyebrow} title={WHAT_IS.title} body={WHAT_IS.body} className="mb-0 sm:mb-0" />
        <div className="grid gap-4 sm:grid-cols-2">
          {WHAT_IS.points.map((p, i) => {
            const Icon = POINT_ICONS[i];
            return (
              <div key={p.title} className="flex flex-col gap-3 rounded-[22px] border border-[#ebe4d3] bg-[#fbf8f1] p-6">
                <span className="flex size-10 items-center justify-center rounded-xl bg-[#17150f] text-[#f2c230]">
                  <Icon className="size-5" />
                </span>
                <h3 className="text-[17px] font-semibold text-[#17150f]">{p.title}</h3>
                <p className="text-[14px] leading-[22px] text-[#6b665c]">{p.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

/** Dark band: the three things an office does, and the tools it replaces. */
export function Pillars() {
  return (
    <section className="bg-[#17150f] py-16 text-white sm:py-24">
      <Container>
        <div className="mb-12 flex max-w-[720px] flex-col gap-4">
          <span className="w-fit rounded-full bg-[#f2c230] px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#17150f]">
            Teach · Connect · Earn
          </span>
          <h2 className="text-[30px] font-bold leading-[1.12] tracking-[-1px] sm:text-[42px]">
            Everything your organisation needs, in one office
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {PILLARS.map((p) => {
            const Icon = PILLAR_ICONS[p.id];
            return (
              <div key={p.id} className="flex flex-col gap-3 rounded-[22px] border border-white/10 bg-white/[0.04] p-7">
                <Icon className="size-7 text-[#f2c230]" />
                <h3 className="text-[22px] font-semibold">{p.title}</h3>
                <p className="text-[15px] leading-[24px] text-white/70">{p.body}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-12 flex flex-col gap-4 rounded-[22px] border border-white/10 p-6 sm:p-8">
          <p className="text-[15px] font-semibold text-white">One office replaces:</p>
          <ul className="flex flex-wrap gap-2">
            {REPLACES.map((r) => (
              <li key={r} className="flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3.5 py-2 text-[13px] text-white/70">
                <X className="size-3.5 text-[#f2c230]" /> {r}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionHeading eyebrow="How it works" title="Open your office in four steps" center />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <Card className="flex h-full flex-col gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-[#f2c230] text-[15px] font-bold text-[#17150f]">
                {i + 1}
              </span>
              <h3 className="text-[17px] font-semibold text-[#17150f]">{s.title}</h3>
              <p className="text-[14px] leading-[22px] text-[#6b665c]">{s.body}</p>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}
