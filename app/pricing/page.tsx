import type { Metadata } from "next";
import Pricing from "@/components/Pricing";
import PlanCalculator from "@/components/PlanCalculator";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Start free, then upgrade to Creator (₹999/month) or Business (₹3,999/month) for lower fees, custom domains and more admins. Prices exclude GST.",
  alternates: { canonical: "/pricing" },
};

export default function OfficesPricingPage() {
  return (
    <>
      <Pricing asPage />
      <PlanCalculator />
      <Faq />
      <FinalCta />
    </>
  );
}
