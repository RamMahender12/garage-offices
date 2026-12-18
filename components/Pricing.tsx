"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  OFFICE_ADD_ONS,
  OFFICE_PLANS,
  formatInr,
  monthsFreeYearly,
  subscriptionPerMonth,
  type Billing,
  type OfficePlan,
} from "@/lib/pricing";
import { startFreeHref, TALK_HREF } from "@/lib/links";
import { ButtonLink, Section, SectionHeading, Stamp } from "./ui";

function BillingToggle({ billing, onChange }: { billing: Billing; onChange: (b: Billing) => void }) {
  const options: { id: Billing; label: string }[] = [
    { id: "monthly", label: "Monthly" },
    { id: "yearly", label: "Yearly · 2 months free" },
  ];
  return (
    <div role="radiogroup" aria-label="Billing period" className="inline-flex rounded-[8px] border border-line bg-paper p-1">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={billing === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            "rounded-[6px] px-4 py-2 text-[13px] font-semibold transition-colors",
            billing === o.id ? "bg-marker text-black" : "text-graphite hover:text-ink"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** One plan as a column of the ruled pricing ledger. */
function PlanColumn({ plan, billing, first }: { plan: OfficePlan; billing: Billing; first: boolean }) {
  const perMonth = subscriptionPerMonth(plan, billing);
  const free = plan.monthly === 0;
  return (
    <div
      className={cn(
        "flex flex-col gap-6 py-8 lg:px-8",
        first ? "lg:pl-0" : "border-t border-line lg:border-l lg:border-t-0"
      )}
    >
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-[22px] font-bold tracking-[-0.01em] text-ink">{plan.name}</h3>
          {plan.highlighted && <Stamp>Most popular</Stamp>}
        </div>
        <p className="text-[14px] text-graphite">{plan.tagline}</p>
      </div>
      <div className="flex flex-col gap-1">
        <p className="flex items-baseline gap-1.5">
          <span className="text-[42px] font-bold tabular tracking-[-0.03em] text-ink">
            {free ? "₹0" : formatInr(perMonth)}
          </span>
          <span className="text-[14px] text-graphite">/ month</span>
        </p>
        <p className="min-h-[20px] text-[13px] text-graphite">
          {free
            ? "Free forever"
            : billing === "yearly"
              ? `${formatInr(plan.yearly)} billed yearly · ${monthsFreeYearly(plan)} months free`
              : `or ${formatInr(plan.yearly)} / year`}
        </p>
        <p className="mt-2 text-[13px] font-semibold text-marker">
          <span className="font-mono tabular">{Math.round(plan.saleFee * 100)}%</span> Garage fee on sales
        </p>
      </div>
      {/* Every plan starts the same way: Garage login, then a free office you can upgrade from billing. */}
      <div className="flex flex-col gap-2">
        <ButtonLink href={startFreeHref()} variant={plan.highlighted ? "primary" : "outline"} className="w-full">
          Start for free
        </ButtonLink>
        <p className="text-center text-[12px] text-faint">
          {free ? "No card needed" : `Upgrade to ${plan.name} from your office's billing`}
        </p>
      </div>
      <ul className="flex flex-col border-t border-dashed border-rule">
        {plan.features.map((f) => (
          <li
            key={f}
            className="flex min-h-8 items-center gap-2 border-b border-dashed border-rule py-1 text-[14px] text-graphite"
          >
            <Check aria-hidden="true" className="size-4 shrink-0 text-marker" /> {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Pricing({ asPage = false }: { asPage?: boolean }) {
  const [billing, setBilling] = useState<Billing>("yearly");
  return (
    <Section id="pricing" className={cn("ruled", asPage && "pt-32 sm:pt-40")}>
      <SectionHeading
        center
        eyebrow="Pricing"
        title={asPage ? "Simple pricing that grows with you" : "Free to start. Upgrade when you grow."}
        body="Every plan includes your community, classes, payments and payouts dashboard. Prices exclude 18% GST; payment-gateway charges are the same on every plan."
      />
      <div className="mb-12 flex justify-center">
        <BillingToggle billing={billing} onChange={setBilling} />
      </div>
      <div className="grid border-y border-line lg:grid-cols-3">
        {OFFICE_PLANS.map((p, i) => (
          <PlanColumn key={p.id} plan={p} billing={billing} first={i === 0} />
        ))}
      </div>

      {asPage && (
        <div className="mt-16">
          <h3 className="mb-5 text-[20px] font-semibold text-ink">Add-ons</h3>
          <div className="border-t border-line">
            {OFFICE_ADD_ONS.map((a) => (
              <div
                key={a.name}
                className="grid gap-1 border-b border-dashed border-rule py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[15px] font-semibold text-ink">{a.name}</p>
                  <p className="shrink-0 text-[13px] font-semibold text-marker">{a.price}</p>
                </div>
                <p className="text-[14px] leading-[22px] text-graphite">{a.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-[14px] text-graphite">
            Running a large school or institute?{" "}
            <a href={TALK_HREF} className="font-semibold text-ink underline underline-offset-4">
              Talk to us
            </a>{" "}
            about custom plans.
          </p>
        </div>
      )}
    </Section>
  );
}
