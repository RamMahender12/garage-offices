"use client";

import { useSearchParams } from "next/navigation";
import TemplateCustomizer from "./TemplateCustomizer";

/** /dashboard/customize?office=<id>&template=<slug>&name=<office name> */
export default function CustomizePage() {
  const params = useSearchParams();
  const office = params.get("office") || "";
  const slug = params.get("template") || "";
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 pt-[84px] sm:px-6">
      {office && slug ? (
        <TemplateCustomizer orgId={office} slug={slug} officeName={params.get("name") || "Your office"} />
      ) : (
        <p className="py-20 text-center text-graphite">Open a template from the dashboard to customize it.</p>
      )}
    </div>
  );
}
