import { ButtonLink, Section } from "@/components/ui";

export default function NotFound() {
  return (
    <Section className="pt-40 pb-32 text-center">
      <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#8a6500]">404</p>
      <h1 className="mt-3 text-[36px] font-bold tracking-[-1px] text-[#17150f] sm:text-[48px]">This page isn&apos;t here</h1>
      <p className="mx-auto mt-4 max-w-[480px] text-[17px] text-[#6b665c]">
        The link may be old, or the page may have moved. Try the home page or browse our templates.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/templates" variant="outline">
          Browse templates
        </ButtonLink>
      </div>
    </Section>
  );
}
