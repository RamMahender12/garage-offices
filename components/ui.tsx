import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The Garage Offices site's own look: light and warm, with Garage gold as the accent, so it reads as its own
 * product site rather than the dark app. Colours are written as Tailwind arbitrary values, like the rest of the repo.
 *
 * ink #17150f · muted #6b665c · page #fbf8f1 · surface #ffffff · line #ebe4d3 · gold #f2c230 · gold text #8a6500
 */
export const PAGE_X = "px-5 sm:px-8 lg:px-16 xl:px-[112px]";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1320px]", PAGE_X, className)}>{children}</div>;
}

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-16 sm:py-24", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full bg-[#f2c230]/20 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8a6500]",
        className
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  center,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex max-w-[720px] flex-col gap-4 sm:mb-14",
        center && "mx-auto items-center text-center",
        className
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-[30px] font-bold leading-[1.12] tracking-[-1px] text-[#17150f] sm:text-[42px]">{title}</h2>
      {body && <p className="text-[16px] leading-[26px] text-[#6b665c] sm:text-[18px] sm:leading-[30px]">{body}</p>}
    </div>
  );
}

const BUTTON_STYLES = {
  primary: "bg-[#17150f] text-white hover:bg-[#2b281f]",
  gold: "bg-[#f2c230] text-[#17150f] hover:bg-[#f5cd52]",
  outline: "border border-[#d9d1bd] bg-white text-[#17150f] hover:border-[#17150f]",
  ghost: "text-[#17150f] hover:bg-[#17150f]/5",
} as const;

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof BUTTON_STYLES;
  size?: "sm" | "md" | "lg";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2c230] focus-visible:ring-offset-2",
        size === "sm" && "h-9 px-4 text-[13px]",
        size === "md" && "h-11 px-6 text-[14px]",
        size === "lg" && "h-13 px-7 text-[15px]",
        BUTTON_STYLES[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-[24px] border border-[#ebe4d3] bg-white p-6 sm:p-7", className)}>{children}</div>;
}
