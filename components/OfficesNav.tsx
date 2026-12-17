"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SIGN_IN_HREF, startFreeHref } from "@/lib/links";
import { clearSession, useSession } from "@/lib/session";
import { NAV_LINKS } from "./content";
import { ButtonLink, Container } from "./ui";

/** The Garage Offices wordmark: Garage's gold mark with the product name. */
export function OfficesWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="flex size-8 items-center justify-center rounded-[10px] bg-[#17150f]">
        {/* Three stacked bars, echoing the Garage door mark. */}
        <span className="flex flex-col gap-[3px]">
          <span className="block h-[3px] w-4 rounded-full bg-[#f2c230]" />
          <span className="block h-[3px] w-4 rounded-full bg-[#f2c230]" />
          <span className="block h-[3px] w-4 rounded-full bg-[#f2c230]" />
        </span>
      </span>
      <span className="text-[17px] font-bold tracking-[-0.3px] text-[#17150f]">
        Garage <span className="font-medium text-[#6b665c]">Offices</span>
      </span>
    </span>
  );
}

export default function OfficesNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const session = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "border-b border-[#ebe4d3] bg-[#fbf8f1]/90 backdrop-blur-xl" : "bg-transparent"
      )}
    >
      <Container className="flex h-[68px] items-center justify-between gap-6">
        <Link href="/" aria-label="Garage Offices home">
          <OfficesWordmark />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-[14px] font-medium text-[#4a463e] transition-colors hover:bg-[#17150f]/5 hover:text-[#17150f]"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {session ? (
            <>
              <span className="max-w-[200px] truncate px-2 text-[13px] text-[#6b665c]">{session.email}</span>
              <ButtonLink href={SIGN_IN_HREF} variant="outline" size="sm">
                Dashboard
              </ButtonLink>
              <button
                type="button"
                onClick={clearSession}
                className="h-9 rounded-full px-4 text-[13px] font-semibold text-[#17150f] hover:bg-[#17150f]/5"
              >
                Sign out
              </button>
            </>
          ) : (
            <ButtonLink href={SIGN_IN_HREF} variant="ghost" size="sm">
              Sign in
            </ButtonLink>
          )}
          <ButtonLink href={startFreeHref()} size="sm">
            Start for free
          </ButtonLink>
        </div>

        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-full border border-[#d9d1bd] bg-white text-[#17150f] md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {open && (
        <Container className="flex flex-col gap-1 pb-6 md:hidden">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-[15px] font-medium text-[#4a463e] hover:bg-[#17150f]/5"
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-3 grid grid-cols-2 gap-3">
            {session ? (
              <ButtonLink href={SIGN_IN_HREF} variant="outline">
                Dashboard
              </ButtonLink>
            ) : null}
            {session ? (
              <button
                type="button"
                onClick={clearSession}
                className="h-11 rounded-full border border-[#d9d1bd] bg-white text-[14px] font-semibold text-[#17150f]"
              >
                Sign out
              </button>
            ) : (
              <ButtonLink href={SIGN_IN_HREF} variant="outline">
                Sign in
              </ButtonLink>
            )}
            <ButtonLink href={startFreeHref()}>Start for free</ButtonLink>
          </div>
        </Container>
      )}
    </header>
  );
}
