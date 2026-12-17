# Garage Offices

The public website for **Garage Offices**: the online office for schools, tutors, coaching institutes, coaches and
growing businesses. It is its own Next.js project, separate from the Garage app (Garage HQ).

## Pages

| Path | What it is |
|---|---|
| `/` | Landing page: what Garage Offices is, how it works, templates, pricing, FAQ, "Start for free" |
| `/templates` | All templates, filterable by Education, Coaching & wellness, Business, Community |
| `/templates/[slug]` | One page per template (`school`, `tutor`, `coaching-institute`, `music-dance-academy`, `fitness-coach`, `yoga-wellness`, `consultant`, `d2c-brand`, `creator-community`) |
| `/pricing` | Plans, add-ons and the plan calculator |
| `/investors` | For investors: live traction (offices, members, founders, sign-ups, cities, countries from the Garage API's public stats, hourly), the problem, the product, the business model and the company |
| `/dashboard` | Signed-in dashboard: your offices, plans and setup steps, and new-office setup |
| `/sitemap.xml`, `/robots.txt` | Generated for search engines |

## Login: the same Garage login

**Sign in** and **Start for free** open this site's dashboard (`/dashboard`). Signed out, a login popup
(`components/LoginDialog.tsx`) asks for the email and the 6-digit code first: the same Garage login as the OTC and
seller sites, through the Garage API's `/auth/request-otp` and `/auth/verify-otp`. The session is kept on this site
(`lib/session.ts`).

After signing in, the dashboard asks which office to open, like the Garage seller site's office picker
(`components/OfficePicker.tsx`): every office you're in, with your role, or **Create new office**. Choosing one calls
`/auth/select-org`; **Switch office** goes back to the list. For the office you open, the dashboard (`components/Dashboard.tsx`) shows:

- **Your offices** (from `/auth/me`): each office's plan, its price, the Garage fee on sales and the member limit
  (from `lib/pricing.ts`), and what upgrading would change.
- **Payouts** (`components/Payouts.tsx`): each office's paid orders from its communities, courses, workshops and
  digital products (`/feed/founder/invoices`, the founder Orders data the Garage app shows): total sales, the last 30
  days, the plan's Garage fee and the estimated payout, per currency, plus the latest 10 orders. The API has no
  settlement records, so the payout is an estimate before payment-gateway charges and GST (`lib/payouts.ts`).
- **Templates**: one office holds many templates (a school can also run tutor batches and a community). Each office
  card lists its templates with their setup steps; add more or remove one. The API can't store them yet, so they're
  kept in the browser (`lib/office-templates.ts`).
- **Create new office**: name, and optionally category and description; it's created on the free Starter plan with the
  same calls the Garage app makes (`lib/garage-api.ts`). "Start for free" on a template page offers to add that template.
- Payouts and templates show for offices you founded; members and guests see the plan only.

- Already signed in to the app? It skips the login and goes straight to office creation.
- New to Garage? The account is created in the same login step, then office creation opens.
- The links are built in `lib/links.ts`. The `redirect` they carry is a path inside the app, which is what the
  app's `safeRedirect` (in its `lib/deeplink.ts`) allows.

Templates are a setup guide on this site for now: adding one doesn't yet create its channels, classes and sample
offers in the office. That needs the Garage API to support templates.

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local   # then edit if needed
npm run dev                  # http://localhost:3000
```

| Variable | Default | What it does |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://offices.garage.app` | This site's public address, for canonical links, sitemap and social previews |
| `NEXT_PUBLIC_GARAGE_APP_URL` | `https://my.garage.app` | The Garage app that owns login and offices. Point it at staging, or at the app running locally on another port, while testing |
| `NEXT_PUBLIC_GARAGE_API_URL` | `https://test.garage.app` | The Garage API the login popup sends the code through. Use the same API as the app in `NEXT_PUBLIC_GARAGE_APP_URL` |

Other commands:

```bash
npm run build      # production build
npm start          # serve the build
npm run lint
npm run typecheck
npm test           # unit tests for prices, templates and login links
```

## Where things live

```
app/                     routes (App Router)
  layout.tsx             site shell: nav, footer, fonts, default SEO
  page.tsx               landing page
  templates/             gallery and one page per template
  pricing/               pricing page
components/              page sections (Hero, WhatIs, Pricing, TemplatePreview, ...) and ui.tsx (buttons, sections)
components/content.ts    landing-page and FAQ text
lib/templates.ts         the templates: add one here and its page, card and sitemap entry appear automatically
lib/pricing.ts           plans, prices, fees and the calculator's maths
lib/links.ts             every link into the Garage app (login, office creation, demo booking, privacy)
tests/                   Vitest unit tests
```

### Adding a template

Add an entry to `OFFICE_TEMPLATES` in `lib/templates.ts` with a unique `slug`, a category, an icon, a
6-digit hex `accent`, and its `includes`, `sampleOffers`, `channels` and `preview`. `npm test` checks that every
template has what its page needs.

### Changing prices

Edit `OFFICE_PLANS` in `lib/pricing.ts`. The pricing cards, calculator and FAQ figures all read from it
(update the FAQ text in `components/content.ts` if you change the fee percentages).

## Deploying

Any Next.js host works (Vercel, or `npm run build && npm start` behind your proxy). Point a domain such as
`offices.garage.app` at it and set the two environment variables above.
