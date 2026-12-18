---
name: Garage Offices
description: One online office for classes, parents and fees, kept like a black ruled notebook.
colors:
  paper: "#0c0c0e"
  sheet: "#131318"
  sheet-2: "#1a1a22"
  rule: "#23232c"
  line: "#34343f"
  ink: "#f2efe6"
  graphite: "#b3b0a7"
  faint: "#8a877f"
  marker: "#fbd10d"
  amber: "#fba70a"
  danger: "#ff7b6b"
  ok: "#5fd39a"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "68px"
    fontWeight: 800
    lineHeight: "64px"
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "46px"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.3
  lead:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: "32px"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "25px"
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.08em"
  hand:
    fontFamily: "Kalam, Segoe Print, cursive"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: "32px"
  mono:
    fontFamily: "Geist Mono, ui-monospace, Menlo, monospace"
    fontSize: "12px"
    fontWeight: 400
    fontFeature: "\"tnum\""
rounded:
  stamp: "4px"
  button: "6px"
  control: "8px"
  note: "10px"
  dialog: "12px"
  tile: "16px"
spacing:
  rule: "32px"
  row: "64px"
  section: "96px"
  section-mobile: "64px"
  gutter-mobile: "20px"
  gutter-sm: "32px"
  gutter-lg: "64px"
  gutter-xl: "112px"
  container: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.marker}"
    textColor: "#000000"
    rounded: "{rounded.button}"
    padding: "0 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.amber}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0 24px"
    height: "44px"
  button-outline-hover:
    textColor: "{colors.marker}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "0"
  stamp:
    textColor: "{colors.amber}"
    rounded: "{rounded.stamp}"
    padding: "0.25em 0.7em"
  note:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.note}"
    padding: "24px"
  billing-toggle:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "4px"
  billing-toggle-active:
    backgroundColor: "{colors.marker}"
    textColor: "#000000"
    rounded: "{rounded.button}"
---

# Design System: Garage Offices

## Overview

**Creative North Star: "The Night Notebook"**

The office is a notebook the educator keeps. Every marketing surface is a sheet of near-black paper with faint ruled lines on a 32px rhythm, ivory ink set in Geist, and a single Garage-yellow margin rule that holds the page's primary action. Classes, homework and fees are written in, not boxed up: content sits on the rule as rows separated by dashed hairlines, and status is pressed on with a rotated rubber stamp.

The world refuses the category default of a glowing dark SaaS hero over a card grid. Yellow is ink you spend sparingly: the primary button, the current choice, check marks, money figures and stamps. Handwriting appears only where something has been written into the notebook (the hero's "Today" notes, a margin aside), never as set type for headings or UI.

The template preview and customizer (`components/SitePreview.tsx`, `components/TemplateCustomizer.tsx`, `lib/template-customization.ts`) are deliberately outside this world. They render each office's own brand (its accent, one of six font pairings, its radius, light or dark mode, and the Clean, Bold, Notebook, Classic and Soft presets) through their own CSS variables. Notebook tokens must not leak into them and their values are not drift.

**Key Characteristics:**
- Near-black ruled paper, ivory ink, one yellow margin line.
- Rows on the rule, not cards in a grid; dashed hairlines between entries.
- Rotated, bordered uppercase stamps for status only.
- Square-ish yellow buttons with black text.
- Geist for set type, Geist Mono for times and figures, Kalam for written-in notes.

## Colors

A warm-black page with ivory ink and one loud yellow that is rationed.

### Primary
- **Garage Marker** (#fbd10d): primary buttons, the active toggle option, check marks, money and metric figures, the margin rule, focus outlines and text selection.
- **Garage Amber** (#fba70a): primary-button hover and stamp ink. Never a fill on its own.

### Neutral
- **Night Paper** (#0c0c0e): the page and `theme-color`.
- **Sheet** (#131318): raised notes, dialogs and panels.
- **Sheet Two** (#1a1a22): hover and inset wells (icon tiles in the dashboard and office picker).
- **Ruled Line** (#23232c): the notebook lines, dashed row separators, note hairlines.
- **Pencil Line** (#34343f): stronger borders: list tops and bottoms, inputs, outline buttons, plan-column dividers, the grey margin rule.
- **Ivory Ink** (#f2efe6): headings and body text.
- **Graphite** (#b3b0a7): secondary text, leads, descriptions.
- **Faint** (#8a877f): tertiary text, times, captions, struck-through items.

### Status
- **Danger** (#ff7b6b) and **OK** (#5fd39a): form errors and success states only.

### Named Rules
**The Rationed Yellow Rule.** Marker yellow marks the one thing to do or the one thing chosen; if two yellow fills compete in a viewport, one of them is wrong.

**The Grey Margin Rule.** Structural margin lines inside a page (such as the steps in "Open your office in four steps") set `--margin-color: var(--color-line)`; the yellow margin is reserved for ruled sheets that carry the primary action (Start for free, Use this template, Contact); a sheet without an action gets no margin line.

## Typography

**Display and Body Font:** Geist (ui-sans-serif, system-ui fallback), with `ss01` and `cv11` on. Tight, confident and plain, so action words can be set big.
**Mono Font:** Geist Mono, tabular, for times, counts and fee percentages only.
**Hand Font:** Kalam (Indian Type Foundry), for notes written into the notebook.

### Hierarchy
- **Display** (800, 40px/48px mobile, 58px/64px sm, 68px xl, -0.04em): the hero headline only, set over three rules. The closing CTA uses the same weight and tracking at 38px to 60px with 1.02 line height.
- **Headline** (700, 32px mobile to 46px, 1.08, -0.03em): section headings via `SectionHeading`, balanced, max 760px.
- **Title** (600 to 700, 18px to 22px): template row names, plan names (22px), step titles (20px), FAQ questions (16px).
- **Lead** (400, 17px to 19px on a 32px line, Graphite, max 58 to 62ch): the paragraph under a display or headline, sitting exactly on the rule.
- **Body** (400, 14px to 16px, 22px to 28px line height, Graphite).
- **Label** (600, 12px to 13px, uppercase, 0.08em, Graphite or Faint): form field labels, table heads, footer column titles, the hero notes' "Today" caption. Labels name a field or a column; they never sit above a section heading.
- **Hand** (Kalam 400, 17px to 26px, 32px line height): the hero notes list, the office name on the notes page, and one yellow aside ("One office replaces all of this").
- **Mono** (Geist Mono, 12px to 15px, tabular): times, counts, fee percentages, step numbers.
- **Price** (700, 42px, tabular, -0.03em): plan prices in the pricing ledger.

### Named Rules
**The Written-In Rule.** Kalam marks something the educator wrote; if the text is an interface instruction or a heading, it is Geist.

## Layout

One centered container (max 1320px) with page gutters of 20px, 32px at sm, 64px at lg and 112px at xl. Sections breathe at 64px vertical padding on mobile and 96px from sm, with a 96px scroll margin for anchored nav. Breakpoints are Tailwind defaults (640, 768, 1024, 1280).

The 32px rule (`--rule`) is the rhythm: leads use a 32px line height, list rows are 32px (`min-h-8`) or 64px (`min-h-16`) tall, and the hero headline lands on two-rule line heights (48px, 64px). The margin line sits at 8px on mobile, 56px at sm and 88px at lg, left of the container; on large screens three binder holes sit left of it in the hero.

Lists, not grids, carry repeated content: templates are a ruled list with a 40px icon column, name, what it sets up, and a stamp; plans are three columns of one ledger separated by Pencil Line verticals; add-ons and FAQ are rows with dashed separators.

## Elevation & Depth

Flat by default. Depth comes from tonal layering (Night Paper, then Sheet, then Sheet Two) and hairlines, not shadows.

**Shadow Vocabulary:**
- Binder hole (`inset 0 2px 6px #000, 0 0 0 1px var(--color-rule)`): the three punched holes in the hero.
- Dialog (`shadow-2xl` with a 70% black backdrop): the login dialog only.
- Product shot (`0 30px 80px -30px rgba(0,0,0,0.85)`): the static template preview picture on template pages.

### Named Rules
**The Paper Doesn't Float Rule.** Rows, notes and plan columns never take a drop shadow; a surface separates from the page by Sheet fill and a Ruled Line edge.

## Shapes

Square-ish, never pill-shaped for actions. Stamps 4px, buttons 6px, toggles and small tiles 8px, notes 10px, dialogs and forms 12px, template icon tiles 16px (20px at large size). Full circles are reserved for literal round things: binder holes, step numbers on the margin, avatar initials.

Borders do the structural work: 1px Pencil Line closes a list top and bottom, 1px dashed Ruled Line separates rows inside it, and stamps use a 2px `currentColor` border.

## Components

### Buttons
Plain obvious action words on a square-ish block.
- **Primary:** Marker fill, black text, 600 weight, 6px radius; sizes 36px/13px, 44px/14px, 52px/16px. Hover to Amber over 200ms. Often followed by an arrow icon.
- **Outline:** transparent with a Pencil Line border and Ivory text; hover turns border and text Marker. Used for non-highlighted plan columns.
- **Ghost:** Ivory text with a Pencil Line underline offset 6px; hover turns the underline Marker. The secondary action beside a primary ("See templates", "Talk to us"), with no horizontal padding.
- **Focus:** a 2px Marker outline offset 3px, globally.

### Stamp
The signature mark. Uppercase 800 weight, 0.06em tracking, 11px to 12px, Amber ink, 2px currentColor border, 4px radius, rotated -4deg. Used for status and category: "Most popular", template categories, "Template added: Tutor". The hero stamp lands with `stamp-in` after the notes are written.

### Notes list (hero)
The facing page: a 64px caption row (label left, Kalam office name right) over five 64px rows on a dashed Ruled Line, each a mono time, a Kalam note and a mono Marker figure. Rows reveal with `write-in`, staggered 140ms from 300ms.

### Ruled rows
Template rows, add-ons and FAQ entries share one anatomy: a Pencil Line top, dashed Ruled Line between entries, 16px to 24px vertical padding, hover lifts to `sheet` at 60% (template rows) with the arrow nudging up-right in Marker. FAQ uses native `details` with a rotating chevron.

### Pricing ledger
Three plan columns in one bordered row: name with optional stamp, 42px tabular price, Marker mono fee line, a full-width button (primary only for the highlighted plan), then features as 32px dashed rows with Marker checks. The billing toggle is an 8px-radius radiogroup on Night Paper whose active option fills Marker.

### Note (card)
A raised sheet: Sheet fill, Ruled Line border, 10px radius, 24px to 28px padding. Reserved for forms, calculators and dashboard panels, not for marketing feature grids.

### Margin rule
`.margin-rule` on a relative container draws a 2px line at `--margin`, colored by `--margin-color` (Marker by default) at 0.9 opacity; `.ruled` lays the 32px notebook lines behind it.

## Do's and Don'ts

### Do:
- **Do** set repeated content as rows on the rule with dashed Ruled Line (#23232c) separators and a Pencil Line (#34343f) frame.
- **Do** keep Marker (#fbd10d) for the primary action, the current choice, checks, figures and the margin; hover it to Amber (#fba70a).
- **Do** put leads and list rows on the 32px rule.
- **Do** use the stamp (4px radius, 2px border, -4deg) for status and category labels.
- **Do** use Kalam only for text that is written into the notebook.
- **Do** set inner margin lines to `--margin-color: var(--color-line)` so the yellow margin stays with the opening and closing action.
- **Do** keep the template preview and customizer on their own office-brand variables.

### Don't:
- **Don't** build marketing sections as grids of shadowed rounded cards; that is the category default this world refuses.
- **Don't** put an uppercase label or stamp above a section heading; `SectionHeading` ignores its `eyebrow` prop on purpose.
- **Don't** use pill-shaped buttons or radii above 6px on actions.
- **Don't** give rows, notes or plan columns drop shadows or glows.
- **Don't** use Amber as a fill or Marker for body text.
- **Don't** set headings or interface copy in Kalam, or prose in Geist Mono.
- **Don't** apply notebook tokens inside `SitePreview` or the customizer.
