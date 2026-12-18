import { ButtonLink, Section } from "@/components/ui";

export default function NotFound() {
  return (
    <Section className="pt-40 pb-32 text-center">
      <h1 className="text-[36px] font-bold tracking-[-1px] text-ink sm:text-[48px]">This page isn&apos;t here</h1>
      <p className="mx-auto mt-4 max-w-[480px] text-[17px] text-graphite">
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
