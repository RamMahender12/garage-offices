---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/templates/page.tsx","app/pricing/page.tsx","app/investors/page.tsx","app/dashboard/page.tsx"]
---

# Surface brief: Garage Offices site (home first; templates, pricing, investors, dashboard inherit)

Scope: whole public site + signed-in dashboard rebrand. Mode: Persuade (marketing pages), Operate (dashboard).
Audience: educators in India first (tutors, coaching institutes, schools), then coaches, creators, small businesses.
Job: understand "one online office for classes, parents and fees", then Start for free.
Proof: live Garage API stats only; testimonial/logo slots marked as placeholders for the owner to fill.
Constraints: keep all copy, routes, login popup, office picker, payouts, templates behavior. Garage brand: #0c0c0e, #fbd10d → #fba70a, Geist.

## Direction contract

THESIS: The office is a notebook the educator keeps: a black ruled notebook with one yellow margin rule, where classes, homework and fees are written in. Refuses the category default of a glowing dark SaaS hero over a card grid.

OWN-WORLD: Near-black paper (#0c0c0e) with faint ruled lines (#1c1c24) on a 32px rhythm; one Garage-yellow margin rule (#fbd10d) per page that holds the primary action; ivory ink (#f2efe6) for text, graphite (#a1a1aa) for secondary; amber (#fba70a) only for stamps and hover. Components sit on the rule: rows not cards, dashed separators, stamped labels (bordered, slightly rotated) for status, square-cornered yellow buttons. Geist for set type; Geist Mono only for numbers and timings.

STORY: Visitor sees an office already filled in (a live class, homework, fees), believes it replaces WhatsApp+Zoom+payment links, picks a template, clicks Start for free in the margin.

FIRST VIEWPORT: Left of the yellow margin: binder holes. Right of it: nav on the first rule, headline over 3 rules at display size, lead on 2 rules, Start for free + See templates on the margin line. Facing column: "Today at <office>" notes page listing 5 entries with times and ₹ amounts, and one stamp "TEMPLATE ADDED: TUTOR".

FORM: Night notebook, grounded list position 7 of 7 (re-roll round 1). seed:53dd7d8b12046de3. Raises: passport (each template lands as a stamped page), VU bridge (plans/templates read as one ruled row), streetwear (plain obvious action words set big on the rule).

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
