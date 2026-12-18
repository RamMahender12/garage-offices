import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The Garage Offices look, "night notebook": near-black ruled paper, one Garage-yellow margin rule, ivory ink.
 * Tokens live in app/globals.css (paper, sheet, rule, line, ink, graphite, faint, marker, amber).
 * Yellow is reserved for the primary action, the current choice and stamps.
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

/** A small stamped label. Use for status (Pending, Default, Added), never above a heading. */
export function Stamp({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("stamp text-[11px] text-amber", className)}>{children}</span>;
}

/** Kept for existing callers; renders as an inline stamp. */
export const Eyebrow = Stamp;

export function SectionHeading({
  title,
  body,
  center,
  className,
}: {
  /** Ignored: the notebook look has no labels above headings. */
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex max-w-[760px] flex-col gap-4 sm:mb-14",
        center && "mx-auto items-center text-center",
        className
      )}
    >
      <h2 className="text-balance text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[46px]">
        {title}
      </h2>
      {body && (
        <p className="max-w-[62ch] text-[16px] leading-[28px] text-graphite sm:text-[18px] sm:leading-[32px]">{body}</p>
      )}
    </div>
  );
}

const BUTTON_STYLES = {
  primary: "bg-marker text-black hover:bg-amber",
  gold: "bg-marker text-black hover:bg-amber",
  outline: "border border-line bg-transparent text-ink hover:border-marker hover:text-marker",
  ghost: "text-ink underline decoration-line underline-offset-[6px] hover:decoration-marker",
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
        "inline-flex shrink-0 items-center justify-center gap-2 rounded-[6px] font-semibold transition-colors duration-200",
        size === "sm" && "h-9 px-4 text-[13px]",
        size === "md" && "h-11 px-6 text-[14px]",
        size === "lg" && "h-[52px] px-7 text-[16px]",
        BUTTON_STYLES[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}

/** A note on the page: a raised sheet with a hairline edge. */
export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-[10px] border border-rule bg-sheet p-6 sm:p-7", className)}>{children}</div>;
}
