import Link from "next/link";
import { OFFICE_TEMPLATES } from "@/lib/templates";
import { PRIVACY_HREF, SIGN_IN_HREF, startFreeHref } from "@/lib/links";
import { OfficesWordmark } from "./OfficesNav";
import { Container } from "./ui";

export default function OfficesFooter() {
  const columns = [
    {
      title: "Product",
      links: [
        { label: "What it is", href: "/#what" },
        { label: "Pricing", href: "/pricing" },
        { label: "Start for free", href: startFreeHref() },
        { label: "Sign in", href: SIGN_IN_HREF },
      ],
    },
    {
      title: "Templates",
      links: [
        ...OFFICE_TEMPLATES.slice(0, 5).map((t) => ({ label: t.name, href: `/templates/${t.slug}` })),
        { label: "All templates", href: "/templates" },
      ],
    },
    {
      title: "Garage",
      links: [
        { label: "Garage Shop", href: "https://garage.app" },
        { label: "Investors", href: "/investors" },
        { label: "Privacy", href: PRIVACY_HREF },
        { label: "Contact us", href: "mailto:info@garage.app" },
      ],
    },
  ];

  return (
    <footer className="border-t border-[#ebe4d3] bg-white">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <OfficesWordmark />
          <p className="max-w-[320px] text-[14px] leading-[22px] text-[#6b665c]">
            The online office for schools, tutors, coaches and growing businesses. Part of Garage.
          </p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title} className="flex flex-col gap-3">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#17150f]">{c.title}</p>
            {c.links.map((l) => (
              <Link key={l.label} href={l.href} className="text-[14px] text-[#6b665c] hover:text-[#17150f]">
                {l.label}
              </Link>
            ))}
          </nav>
        ))}
      </Container>
      <Container className="border-t border-[#ebe4d3] py-6">
        <p className="text-[12px] text-[#8b867b]">© {new Date().getFullYear()} Garage. Prices exclude GST.</p>
      </Container>
    </footer>
  );
}
