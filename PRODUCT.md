# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: educators in India: tutors, coaching institutes and schools moving their classes, parents and fees off WhatsApp groups, Zoom links and payment links. Secondary: coaches (fitness, yoga, career, wellness), creators and small businesses (consultants, D2C brands). They arrive on the public site to decide whether to start an office, then use the signed-in dashboard to pick or create an office, add templates and check payouts.

## Product Purpose
Garage Offices is the online office for teaching and service businesses: one office holds community channels, live and recorded classes, courses, events, bookable services, digital products, a store and recurring fees. Success is a visitor clicking "Start for free", signing in, and setting up an office with at least one template.

## Positioning
All-in-one office: one place replaces WhatsApp groups, Zoom, a course site and a payment link. One office holds many templates (a school can also run tutor batches and a community). It runs on Garage (Garage HQ), sharing its login and accounts.

## Operating Context
Visitors compare against WhatsApp + Zoom + Google Forms + UPI links, and against Graphy, Classplus, Teachmint, Kajabi and Skool. Prices are in INR; payments by UPI or card. Login is email + 6-digit code via the Garage API, in a popup on this site.

## Capabilities and Constraints
- Next.js 15 App Router site, Tailwind v4, separate from the Garage web app (do not modify that repo).
- Garage API (`/auth/*`, `/org/*`, `/feed/founder/invoices`, public stats). Templates and their customizations are stored in the browser (localStorage) until the API can store them.
- Plans and fees come from `lib/pricing.ts`; payouts are estimates before gateway charges and GST.

## Brand Commitments
Garage brand: dark UI, Garage yellow `#fbd10d` to amber `#fba70a`, near-black `#0c0c0e`, Geist type, matching the Garage web app. Name: "Garage Offices". Voice: plain, direct, no hype.

## Evidence on Hand
- Live public stats from the Garage API (offices, members, founders, sign-ups, cities, countries), via `lib/traction.ts`.
- No testimonials, customer logos or case studies yet: the owner will supply them later. Use clearly marked placeholder slots; never invent quotes, names or numbers.

## Product Principles
1. Educators first: classes, parents and fees lead the story.
2. Show the real office, not abstract art.
3. One office, many templates; every template is customizable.
4. Truthful numbers only: live stats or none.
