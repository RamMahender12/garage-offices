import type { Metadata } from "next";
import { Section, SectionHeading, Container, ButtonLink } from "@/components/ui";
import { PILLARS, REPLACES } from "@/components/content";
import { OFFICE_ADD_ONS, OFFICE_PLANS, formatInr } from "@/lib/pricing";
import { OFFICE_TEMPLATES } from "@/lib/templates";
import { getTraction } from "@/lib/traction";

export const metadata: Metadata = {
  title: "Investors",
  description:
    "Garage Offices is paid SaaS for India's schools, tutors, coaches and small businesses: subscriptions plus a fee on what each office sells.",
  alternates: { canonical: "/investors" },
};

export const revalidate = 3600;

const number = new Intl.NumberFormat("en-IN");

export default async function InvestorsPage() {
  const traction = await getTraction();
  const paidPlans = OFFICE_PLANS.filter((p) => p.monthly > 0);

  return (
    <>
      <section className="ruled pb-12 pt-32 sm:pb-16 sm:pt-40">
        <Container className="flex max-w-[1320px] flex-col gap-6">
          <h1 className="max-w-[860px] text-balance text-[40px] font-extrabold leading-[1.04] tracking-[-0.04em] sm:text-[60px]">
            The online office for India&apos;s schools, tutors and small businesses
          </h1>
          <p className="max-w-[720px] text-[17px] leading-[32px] text-graphite sm:text-[19px]">
            Garage Offices is paid SaaS: each office pays a monthly plan and a fee on what it sells. Community, live
            classes, courses, bookings, a store and payments, in one place.
          </p>
        </Container>
      </section>

      {traction && (
        <section className="pb-8">
          <Container>
            <div className="grid grid-cols-2 border-y border-line sm:grid-cols-3 lg:grid-cols-6">
              {[
                { label: "Offices", value: traction.offices },
                { label: "Members", value: traction.members },
                { label: "Founders", value: traction.founders },
                { label: "Joined in the last 30 days", value: traction.joinedThisMonth },
                { label: "Cities with an office", value: traction.cities },
                { label: "Countries with an office", value: traction.countries },
              ].map((s) => (
                <div key={s.label} className="border-b border-rule py-6 pr-4 sm:border-b-0 lg:border-l lg:pl-5 lg:first:border-l-0 lg:first:pl-0">
                  <p className="font-mono text-[34px] font-semibold tabular tracking-[-0.02em] text-marker">{number.format(s.value)}</p>
                  <p className="mt-1 text-[13px] text-graphite">{s.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[12px] text-faint">
              Live across all of Garage, updated hourly. Members are people with a Garage account; founders are those
              who run an office.
            </p>
          </Container>
        </section>
      )}

      <Section>
        <SectionHeading
          eyebrow="The problem"
          title="Running a class or a small business online takes six tools"
          body="Tutors, schools, coaches and D2C brands stitch together chat groups, course sites, booking links and payment links. Members are scattered, payments are chased by hand, and nothing shows what's working."
        />
        <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {REPLACES.map((r) => (
            <p key={r} className="flex h-12 items-center border-b border-dashed border-rule text-[16px] text-faint line-through decoration-marker decoration-2">
              {r}
            </p>
          ))}
        </div>
      </Section>

      <Section className="ruled">
        <SectionHeading
          eyebrow="The product"
          title="One office, ready in minutes"
          body={`An office brings everyone together with one link and one login, and pays out by UPI or card. ${OFFICE_TEMPLATES.length} ready-made templates get schools, tutors, coaches and brands started on day one. It competes with Skool, Kajabi and Circle globally, and Graphy and Exly in India, with payments built in.`}
        />
        <div className="grid border-y border-line md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <div
              key={p.id}
              className={`flex flex-col gap-3 py-8 md:px-8 ${i > 0 ? "border-t border-line md:border-l md:border-t-0" : "md:pl-0"}`}
            >
              <h3 className="text-[22px] font-bold tracking-[-0.01em]">{p.title}</h3>
              <p className="text-[15px] leading-[24px] text-graphite">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Business model"
          title="Subscriptions plus a share of every sale"
          body="Revenue grows with both the number of offices and what they sell. Lower fees on paid plans give growing offices a reason to upgrade."
        />
        <div className="grid border-y border-line md:grid-cols-3">
          {OFFICE_PLANS.map((p, i) => (
            <div
              key={p.id}
              className={`py-6 md:px-8 ${i > 0 ? "border-t border-line md:border-l md:border-t-0" : "md:pl-0"}`}
            >
              <h3 className="text-[20px] font-bold">{p.name}</h3>
              <p className="mt-2 text-[26px] font-bold tabular text-marker">
                {p.monthly ? `${formatInr(p.monthly)}/month` : "Free"}
              </p>
              <p className="mt-1 text-[15px] text-graphite">
                {Math.round(p.saleFee * 100)}% Garage fee on sales
                {p.memberLimit ? ` · up to ${number.format(p.memberLimit)} members` : ""}
              </p>
            </div>
          ))}
        </div>
        <ul className="mt-8">
          {OFFICE_ADD_ONS.map((a) => (
            <li key={a.name} className="flex min-h-12 items-center justify-between gap-4 border-b border-dashed border-rule">
              <span className="text-[15px] font-semibold">{a.name}</span>
              <span className="text-[14px] text-graphite">{a.price}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13px] text-faint">
          Paid plans from {formatInr(Math.min(...paidPlans.map((p) => p.monthly)))} a month. Prices exclude GST.
        </p>
      </Section>

      <Section className="ruled margin-rule relative [--margin:8px] sm:[--margin:56px] lg:[--margin:88px]">
        <SectionHeading
          eyebrow="Company"
          title="Starfish Accelerator Partners Pvt Ltd"
          body="Garage Offices is part of Garage, which also runs Garage Shop, a creator-commerce marketplace, and GaragePay."
        />
        <ButtonLink href="mailto:info@garage.app?subject=Investor%20enquiry%20%E2%80%94%20Garage%20Offices" variant="primary">
          Contact us: info@garage.app
        </ButtonLink>
      </Section>
    </>
  );
}
