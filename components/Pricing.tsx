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
import { ButtonLink, Section, SectionHeading } from "./ui";

function BillingToggle({ billing, onChange }: { billing: Billing; onChange: (b: Billing) => void }) {
  const options: { id: Billing; label: string }[] = [
    { id: "monthly", label: "Monthly" },
    { id: "yearly", label: "Yearly · 2 months free" },
  ];
  return (
    <div role="radiogroup" aria-label="Billing period" className="inline-flex rounded-full border border-rule bg-sheet p-1">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={billing === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            "rounded-full px-4 py-2 text-[13px] font-semibold transition-colors",
            billing === o.id ? "bg-marker text-black" : "text-graphite hover:text-ink"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function PlanCard({ plan, billing }: { plan: OfficePlan; billing: Billing }) {
  const perMonth = subscriptionPerMonth(plan, billing);
  const free = plan.monthly === 0;
  const dark = !!plan.highlighted;
  return (
    <div
      className={cn(
        "relative flex flex-col gap-6 rounded-[12px] border p-7",
        dark ? "border-marker bg-marker text-black" : "border-rule bg-sheet text-ink"
      )}
    >
      {plan.highlighted && (
        <span className="absolute -top-3 left-7 rounded-full bg-black px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-marker ring-1 ring-marker">
          Most popular
        </span>
      )}
      <div className="flex flex-col gap-1">
        <h3 className="text-[20px] font-semibold">{plan.name}</h3>
        <p className={cn("text-[14px]", dark ? "text-black/65" : "text-graphite")}>{plan.tagline}</p>
      </div>
      <div className="flex flex-col gap-1">
        <p className="flex items-baseline gap-1.5">
          <span className="text-[42px] font-bold tracking-[-1.2px]">{free ? "₹0" : formatInr(perMonth)}</span>
          <span className={cn("text-[14px]", dark ? "text-black/65" : "text-graphite")}>/ month</span>
        </p>
        <p className={cn("min-h-[20px] text-[13px]", dark ? "text-black/65" : "text-graphite")}>
          {free
            ? "Free forever"
            : billing === "yearly"
              ? `${formatInr(plan.yearly)} billed yearly · ${monthsFreeYearly(plan)} months free`
              : `or ${formatInr(plan.yearly)} / year`}
        </p>
        <p
          className={cn(
            "mt-2 w-fit rounded-full px-3 py-1 text-[13px] font-semibold",
            dark ? "bg-black text-marker" : "bg-marker/15 text-marker"
          )}
        >
          {plan.saleFee === 0 ? "0% Garage fee on sales" : `${Math.round(plan.saleFee * 100)}% Garage fee on sales`}
        </p>
      </div>
      {/* Every plan starts the same way: Garage login, then a free office you can upgrade from billing. */}
      <div className="flex flex-col gap-2">
        <ButtonLink href={startFreeHref()} variant={dark ? "primary" : "outline"} className={dark ? "w-full bg-black text-marker hover:bg-black/85" : "w-full"}>
          Start for free
        </ButtonLink>
        <p className={cn("text-center text-[12px]", dark ? "text-black/55" : "text-faint")}>
          {free ? "No card needed" : `Upgrade to ${plan.name} from your office's billing`}
        </p>
      </div>
      <ul className={cn("flex flex-col gap-2.5 border-t pt-5", dark ? "border-black/10" : "border-rule")}>
        {plan.features.map((f) => (
          <li key={f} className={cn("flex items-start gap-2 text-[14px] leading-[20px]", dark ? "text-black/80" : "text-graphite")}>
            <Check className={cn("mt-0.5 size-4 shrink-0", dark ? "text-marker" : "text-marker")} /> {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Pricing({ asPage = false }: { asPage?: boolean }) {
  const [billing, setBilling] = useState<Billing>("yearly");
  return (
    <Section id="pricing" className={asPage ? "pt-32 sm:pt-40" : undefined}>
      <SectionHeading
        center
        eyebrow="Pricing"
        title={asPage ? "Simple pricing that grows with you" : "Free to start. Upgrade when you grow."}
        body="Every plan includes your community, classes, payments and payouts dashboard. Prices exclude 18% GST; payment-gateway charges are the same on every plan."
      />
      <div className="mb-12 flex justify-center">
        <BillingToggle billing={billing} onChange={setBilling} />
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {OFFICE_PLANS.map((p) => (
          <PlanCard key={p.id} plan={p} billing={billing} />
        ))}
      </div>

      {asPage && (
        <div className="mt-16">
          <h3 className="mb-5 text-[20px] font-semibold text-ink">Add-ons</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {OFFICE_ADD_ONS.map((a) => (
              <div key={a.name} className="flex flex-col gap-2 rounded-[12px] border border-rule bg-sheet p-6">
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
