"use client";

import { useId, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { cheapestPlan, formatInr, planCosts, type Billing } from "@/lib/pricing";
import { Section, SectionHeading } from "./ui";

const SALES_STEPS = [0, 10000, 25000, 50000, 75000, 100000, 150000, 200000, 300000, 500000];

function RangeField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  display,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  display: string;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[14px] text-[#4a463e]">
          {label}
        </label>
        <span className="text-[20px] font-bold text-[#17150f]">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#17150f]"
      />
    </div>
  );
}

/** "Which plan saves me money?" Picks the cheapest plan for the visitor's own monthly sales and members. */
export default function PlanCalculator() {
  const [salesIndex, setSalesIndex] = useState(3);
  const [members, setMembers] = useState(250);
  const [billing, setBilling] = useState<Billing>("yearly");
  const sales = SALES_STEPS[salesIndex];

  const costs = useMemo(() => planCosts(sales, members, billing), [sales, members, billing]);
  const best = useMemo(() => cheapestPlan(sales, members, billing), [sales, members, billing]);

  return (
    <Section id="calculator" className="pt-0 sm:pt-0">
      <SectionHeading
        eyebrow="Plan calculator"
        title="Which plan is right for you?"
        body="Move the sliders to match your organisation. We'll show what each plan costs per month, subscription plus Garage fees."
      />
      <div className="grid gap-8 rounded-[26px] border border-[#ebe4d3] bg-white p-6 sm:p-9 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-8">
          <RangeField
            label="Monthly sales and fees collected"
            value={salesIndex}
            onChange={setSalesIndex}
            min={0}
            max={SALES_STEPS.length - 1}
            step={1}
            display={formatInr(sales)}
          />
          <RangeField
            label="Members, students or customers"
            value={members}
            onChange={setMembers}
            min={10}
            max={2000}
            step={10}
            display={members.toLocaleString("en-IN")}
          />
          <label className="flex items-center gap-3 text-[14px] text-[#4a463e]">
            <input
              type="checkbox"
              checked={billing === "yearly"}
              onChange={(e) => setBilling(e.target.checked ? "yearly" : "monthly")}
              className="size-4 accent-[#17150f]"
            />
            Pay yearly (2 months free)
          </label>
        </div>

        <div className="flex flex-col gap-3" aria-live="polite">
          {costs.map((c) => {
            const isBest = c.plan.id === best.plan.id;
            return (
              <div
                key={c.plan.id}
                className={cn(
                  "flex items-center justify-between gap-4 rounded-2xl border p-4",
                  isBest ? "border-[#17150f] bg-[#17150f] text-white" : "border-[#ebe4d3] bg-[#fbf8f1] text-[#17150f]",
                  !c.eligible && "opacity-50"
                )}
              >
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-[15px] font-semibold">
                    {c.plan.name}
                    {isBest && (
                      <span className="rounded-full bg-[#f2c230] px-2 py-0.5 text-[10px] font-bold uppercase text-[#17150f]">
                        Best for you
                      </span>
                    )}
                  </p>
                  <p className={cn("text-[12px]", isBest ? "text-white/65" : "text-[#6b665c]")}>
                    {c.eligible
                      ? `${formatInr(c.subscription)} plan + ${formatInr(c.fees)} fees`
                      : `Up to ${c.plan.memberLimit} members only`}
                  </p>
                </div>
                <p className="shrink-0 text-[19px] font-bold">
                  {c.eligible ? formatInr(c.total) : "—"}
                  {c.eligible && <span className={cn("text-[12px] font-normal", isBest ? "text-white/65" : "text-[#6b665c]")}> /mo</span>}
                </p>
              </div>
            );
          })}
          <p className="text-[12px] text-[#8b867b]">Before 18% GST and payment-gateway charges, which are the same on every plan.</p>
        </div>
      </div>
    </Section>
  );
}
