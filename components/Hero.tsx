import { ArrowRight, Check } from "lucide-react";
import { startFreeHref } from "@/lib/links";
import { HERO } from "./content";
import { ButtonLink, Container } from "./ui";

/** Example day in an office, written like class notes. Illustrative data, labelled as an example on the page. */
const TODAY = [
  { time: "7:30", note: "Class 10 Maths, live", meta: "48 joined", done: true },
  { time: "9:00", note: "Homework in #class-8", meta: "32 replies", done: true },
  { time: "13:00", note: "Fees paid this month", meta: "42 of 48", done: true },
  { time: "17:00", note: "Parents' meeting, Saturday", meta: "31 RSVPs", done: false },
  { time: "", note: "Summer batch course", meta: "₹2,999", done: false },
];

export default function Hero() {
  return (
    <section className="ruled margin-rule relative overflow-hidden pt-32 pb-16 [--margin:8px] sm:pb-24 sm:[--margin:56px] lg:[--margin:88px]">
      {/* Binder holes, left of the margin. */}
      <div aria-hidden="true" className="absolute left-[30px] top-40 hidden flex-col gap-[192px] lg:flex">
        {[0, 1, 2].map((i) => (
          <span key={i} className="block size-7 rounded-full bg-black shadow-[inset_0_2px_6px_#000,0_0_0_1px_var(--color-rule)]" />
        ))}
      </div>

      <Container className="relative grid items-start gap-16 lg:grid-cols-[1.25fr_0.85fr] lg:gap-14">
        <div className="flex flex-col items-start">
          <h1 className="text-balance text-[40px] font-extrabold leading-[48px] tracking-[-0.04em] text-ink sm:text-[58px] sm:leading-[64px] xl:text-[68px]">
            {HERO.title} <span className="text-marker">{HERO.highlight}</span>
          </h1>
          <p className="mt-8 max-w-[58ch] text-[17px] leading-[32px] text-graphite sm:text-[19px]">{HERO.body}</p>
          <div className="mt-8 flex min-h-16 flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink href={startFreeHref()} size="lg">
              {HERO.primaryCta} <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href="/templates" variant="ghost" size="lg" className="px-0">
              {HERO.secondaryCta}
            </ButtonLink>
          </div>
          <ul className="mt-8 flex flex-col gap-0 text-[15px] text-graphite">
            {HERO.proof.map((p) => (
              <li key={p} className="flex h-8 items-center gap-3">
                <Check aria-hidden="true" className="size-4 text-marker" strokeWidth={3} />
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* The facing page: today in an office, written in. */}
        <figure className="relative">
          <figcaption className="flex h-16 items-center justify-between gap-4 border-b border-line">
            <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-faint">Today</span>
            <span className="font-hand text-[22px] text-ink">Vidya Coaching</span>
          </figcaption>
          <ol>
            {TODAY.map((t, i) => (
              <li
                key={t.note}
                className="write-in grid min-h-16 grid-cols-[44px_1fr_auto] items-center gap-x-3 border-b sm:grid-cols-[52px_1fr_auto] border-dashed border-rule"
                style={{ animationDelay: `${300 + i * 140}ms` }}
              >
                <span className="font-mono text-[12px] tabular text-faint">{t.time}</span>
                <span className={`font-hand text-[17px] leading-[32px] sm:text-[19px] ${t.done ? "text-ink" : "text-graphite"}`}>{t.note}</span>
                <span className="font-mono text-[12px] tabular text-marker">{t.meta}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex items-center justify-between gap-4">
            <p className="text-[12px] text-faint">Example office · Tutor template</p>
            <span className="stamp stamp-in whitespace-nowrap text-[12px] text-amber" style={{ animationDelay: "1200ms" }}>
              Template added: Tutor
            </span>
          </div>
        </figure>
      </Container>
    </section>
  );
}
