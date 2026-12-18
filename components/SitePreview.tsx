import type { CSSProperties } from "react";
import { FONTS, onColor, type Item, type Section, type Site } from "@/lib/template-customization";

/**
 * A founder's office page as their members would see it. Styled only from the site's own brand (CSS variables),
 * never from this website's theme, so every office can look like itself.
 */
export function SitePreview({ site, narrow = false }: { site: Site; narrow?: boolean }) {
  const { brand } = site;
  const dark = brand.mode === "dark";
  const font = FONTS[brand.font];
  const vars = {
    "--acc": brand.accent,
    "--on-acc": onColor(brand.accent),
    "--bg": dark ? "#0f0f12" : "#ffffff",
    "--fg": dark ? "#f4f4f5" : "#15151a",
    "--muted": dark ? "#a1a1aa" : "#5b5b66",
    "--card": dark ? "#18181d" : "#f5f5f7",
    "--line": dark ? "#2a2a33" : "#e4e4ea",
    "--r": `${brand.radius}px`,
    "--hf": font.heading,
    "--bf": font.body,
    fontFamily: "var(--bf)",
    background: "var(--bg)",
    color: "var(--fg)",
  } as CSSProperties;

  const sections = site.sections.filter((s) => s.enabled);

  return (
    <div style={vars} className="min-h-full">
      <header
        className="flex items-center justify-between gap-3 px-6 py-4"
        style={{ borderBottom: "1px solid var(--line)" }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          {brand.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={brand.logo} alt="" className="size-9 object-cover" style={{ borderRadius: "var(--r)" }} />
          ) : (
            <span
              className="flex size-9 shrink-0 items-center justify-center text-[15px] font-bold"
              style={{ background: "var(--acc)", color: "var(--on-acc)", borderRadius: "var(--r)" }}
            >
              {(brand.name || "?").trim().charAt(0).toUpperCase()}
            </span>
          )}
          <span className="truncate text-[15px] font-semibold" style={{ fontFamily: "var(--hf)" }}>
            {brand.name || "Your office"}
          </span>
        </div>
        <Button>Join</Button>
      </header>

      {sections.length === 0 && (
        <p className="px-6 py-24 text-center text-[14px]" style={{ color: "var(--muted)" }}>
          Turn on a section to see it here.
        </p>
      )}

      {sections.map((s) => (
        <SectionBlock key={s.id} s={s} site={site} narrow={narrow} />
      ))}

      <footer className="px-6 py-8 text-[12px]" style={{ color: "var(--muted)", borderTop: "1px solid var(--line)" }}>
        {brand.name} · on Garage
      </footer>
    </div>
  );
}

function Button({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex h-10 shrink-0 items-center px-5 text-[14px] font-semibold"
      style={{ background: "var(--acc)", color: "var(--on-acc)", borderRadius: "var(--r)" }}
    >
      {children}
    </span>
  );
}

function Heading({ children, big = false }: { children: React.ReactNode; big?: boolean }) {
  return (
    <h2
      className={big ? "text-[34px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[42px]" : "text-[24px] font-bold tracking-[-0.01em]"}
      style={{ fontFamily: "var(--hf)" }}
    >
      {children}
    </h2>
  );
}

const card: CSSProperties = { background: "var(--card)", border: "1px solid var(--line)", borderRadius: "var(--r)" };
const muted: CSSProperties = { color: "var(--muted)" };

/** Editor-only hint for a section with nothing in it yet. */
function Empty({ children = "No items yet. Add them in the editor." }: { children?: React.ReactNode }) {
  return (
    <p className="mt-4 p-4 text-[13px]" style={{ ...card, ...muted, borderStyle: "dashed" }}>
      {children}
    </p>
  );
}

function SectionBlock({ s, site, narrow }: { s: Section; site: Site; narrow: boolean }) {
  const cols = narrow ? "grid-cols-1" : "grid-cols-2 lg:grid-cols-3";

  if (s.type === "hero") {
    return (
      <section className="px-6 py-16">
        <Heading big>{s.title || site.brand.name}</Heading>
        {site.brand.tagline && (
          <p className="mt-3 text-[18px] font-medium" style={{ color: "var(--acc)" }}>
            {site.brand.tagline}
          </p>
        )}
        {s.body && <p className="mt-4 max-w-[60ch] whitespace-pre-line text-[16px] leading-[1.6]" style={muted}>{s.body}</p>}
        <div className="mt-7">
          <Button>Join {site.brand.name || "now"}</Button>
        </div>
      </section>
    );
  }

  const head = (
    <>
      <Heading>{s.title}</Heading>
      {s.body && <p className="mt-2 max-w-[65ch] whitespace-pre-line text-[15px] leading-[1.6]" style={muted}>{s.body}</p>}
    </>
  );
  const wrap = (children: React.ReactNode) => (
    <section className="px-6 py-10" style={{ borderTop: "1px solid var(--line)" }}>
      {head}
      {children}
    </section>
  );
  const items = s.items;

  switch (s.type) {
    case "about":
      return wrap(s.body ? null : <Empty>Add a few lines about your office in the editor.</Empty>);
    case "offers":
    case "store":
    case "fees":
      return wrap(
        items.length ? (
          <div className={`mt-5 grid gap-3 ${cols}`}>
            {items.map((i) => (
              <div key={i.id} className="flex flex-col gap-2 p-4" style={card}>
                <p className="font-semibold">{i.title}</p>
                {i.body && <p className="text-[13px]" style={muted}>{i.body}</p>}
                {i.meta && <p className="mt-auto text-[18px] font-bold" style={{ color: "var(--acc)" }}>{i.meta}</p>}
              </div>
            ))}
          </div>
        ) : (
          <Empty />
        )
      );
    case "schedule":
    case "events":
      return wrap(items.length ? <Rows items={items} metaFirst /> : <Empty />);
    case "testimonials":
      return wrap(
        items.length ? (
          <div className={`mt-5 grid gap-3 ${narrow ? "grid-cols-1" : "grid-cols-2"}`}>
            {items.map((i) => (
              <figure key={i.id} className="p-5" style={card}>
                <blockquote className="text-[15px] leading-[1.6]">{i.body}</blockquote>
                <figcaption className="mt-3 text-[13px]" style={muted}>
                  <span className="font-semibold" style={{ color: "var(--fg)" }}>{i.title}</span>
                  {i.meta && ` · ${i.meta}`}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <Empty />
        )
      );
    case "faq":
      return wrap(
        items.length ? (
          <div className="mt-5 flex flex-col gap-2">
            {items.map((i) => (
              <details key={i.id} className="p-4" style={card}>
                <summary className="cursor-pointer font-semibold">{i.title}</summary>
                <p className="mt-2 whitespace-pre-line text-[14px]" style={muted}>{i.body}</p>
              </details>
            ))}
          </div>
        ) : (
          <Empty />
        )
      );
    case "team":
      return wrap(
        items.length ? (
          <div className={`mt-5 grid gap-3 ${cols}`}>
            {items.map((i) => (
              <div key={i.id} className="flex items-start gap-3 p-4" style={card}>
                {i.meta ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={i.meta} alt="" className="size-12 shrink-0 rounded-full object-cover" />
                ) : (
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full font-bold" style={{ background: "var(--acc)", color: "var(--on-acc)" }}>
                    {i.title.charAt(0).toUpperCase()}
                  </span>
                )}
                <div>
                  <p className="font-semibold">{i.title}</p>
                  <p className="text-[13px]" style={muted}>{i.body}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Empty />
        )
      );
    case "gallery":
      return wrap(
        items.length ? (
          <div className={`mt-5 grid gap-3 ${narrow ? "grid-cols-2" : "grid-cols-3"}`}>
            {items.map((i) => (
              <figure key={i.id}>
                {i.meta ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={i.meta} alt={i.title} className="aspect-[4/3] w-full object-cover" style={{ borderRadius: "var(--r)" }} />
                ) : (
                  <div className="aspect-[4/3] w-full" style={card} />
                )}
                {i.title && <figcaption className="mt-1.5 text-[13px]" style={muted}>{i.title}</figcaption>}
              </figure>
            ))}
          </div>
        ) : (
          <Empty />
        )
      );
    case "contact":
      return wrap(
        items.length ? (
          <dl className="mt-5 flex flex-col gap-2">
            {items.map((i) => (
              <div key={i.id} className="flex flex-wrap gap-x-4 py-2" style={{ borderBottom: "1px solid var(--line)" }}>
                <dt className="w-28 text-[13px]" style={muted}>{i.title}</dt>
                <dd className="font-medium">
                  {i.meta ? (
                    <a href={i.meta} target="_blank" rel="noreferrer" style={{ color: "var(--acc)" }}>
                      {i.body || i.meta}
                    </a>
                  ) : (
                    i.body
                  )}
                </dd>
              </div>
            ))}
          </dl>
        ) : null
      );
    default:
      return wrap(items.length ? <Rows items={items} /> : s.body ? null : <Empty />);
  }
}

function Rows({ items, metaFirst = false }: { items: Item[]; metaFirst?: boolean }) {
  return (
    <ul className="mt-5 flex flex-col">
      {items.map((i) => (
        <li key={i.id} className="flex gap-4 py-3" style={{ borderBottom: "1px solid var(--line)" }}>
          {metaFirst && (
            <span className="w-24 shrink-0 text-[13px] font-semibold" style={{ color: "var(--acc)" }}>
              {i.meta || "—"}
            </span>
          )}
          <span className="min-w-0">
            <span className="block font-semibold">{i.title}</span>
            {i.body && <span className="block text-[14px]" style={muted}>{i.body}</span>}
          </span>
          {!metaFirst && i.meta && (
            <span className="ml-auto shrink-0 text-[12px] font-semibold" style={{ color: "var(--acc)" }}>{i.meta}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
