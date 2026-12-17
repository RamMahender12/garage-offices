import type { Metadata } from "next";
import Hero from "@/components/Hero";
import { HowItWorks, Pillars, WhatIs } from "@/components/WhatIs";
import TemplatesShowcase from "@/components/TemplatesShowcase";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import { FAQS } from "@/components/content";

export const metadata: Metadata = {
  // The layout's default title is this page's title.
  alternates: { canonical: "/" },
  openGraph: {
    title: "Garage Offices — the online office for schools, tutors and growing businesses",
    description: "Classes, community, events, bookings and a store in one online office. Free to start.",
    url: "/",
  },
};

/** FAQ structured data, so search results can show the questions. */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function OfficesHomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Hero />
      <WhatIs />
      <Pillars />
      <HowItWorks />
      <TemplatesShowcase />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  );
}
