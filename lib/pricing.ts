/**
 * Garage Offices plans: the one source for prices, fees and limits, used by the website (pricing table
 * and plan calculator). Prices are in INR and exclude 18% GST. Payment-gateway charges are not included: they are the
 * same on every plan, so they never change which plan is cheapest.
 */

export type PlanId = "starter" | "creator" | "business";
export type Billing = "monthly" | "yearly";

export interface OfficePlan {
  id: PlanId;
  name: string;
  tagline: string;
  /** Price per month when billed monthly, in INR. */
  monthly: number;
  /** Price for a whole year when billed yearly, in INR. */
  yearly: number;
  /** Garage's fee on each sale made in the office, as a fraction (0.03 = 3%). */
  saleFee: number;
  /** Most paying members the plan allows; null = unlimited. */
  memberLimit: number | null;
  highlighted?: boolean;
  cta: string;
  features: string[];
}

export const OFFICE_PLANS: OfficePlan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Launch your first offer for free",
    monthly: 0,
    yearly: 0,
    saleFee: 0.08,
    memberLimit: 100,
    cta: "Start free",
    features: [
      "Up to 100 members",
      "1 course, 1 digital product, 1 service, 1 event",
      "Community feed and chat",
      "Sell Garage Shop products in your office",
      "Page at garage.app/your-name",
      "Help center support",
    ],
  },
  {
    id: "creator",
    name: "Creator",
    tagline: "For experts earning every month",
    monthly: 999,
    yearly: 9990,
    saleFee: 0.03,
    memberLimit: null,
    highlighted: true,
    cta: "Start 14-day trial",
    features: [
      "Unlimited members",
      "Unlimited courses, products, services and events",
      "Live streams with Buy Now",
      "3 admins and a custom subdomain",
      "Basic WhatsApp + email automations",
      "Full analytics and payouts dashboard",
      "Chat support",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "For teams and brands at scale",
    monthly: 3999,
    yearly: 39990,
    saleFee: 0,
    memberLimit: null,
    cta: "Start 14-day trial",
    features: [
      "Everything in Creator",
      "0% Garage fee on sales",
      "10 admins and your own domain",
      "Remove Garage branding",
      "Advanced automations and recordings library",
      "Data export and API",
      "Priority support and an onboarding call",
    ],
  },
];

export interface OfficeAddOn {
  name: string;
  price: string;
  description: string;
}

export const OFFICE_ADD_ONS: OfficeAddOn[] = [
  {
    name: "Branded mobile app",
    price: "₹49,999 / year",
    description: "Your office as its own app in the App Store and Google Play.",
  },
  {
    name: "Done-for-you setup",
    price: "₹4,999 one-time",
    description: "Our team builds your office, first product and landing page in 48 hours.",
  },
  {
    name: "Extra admins",
    price: "₹299 / admin / month",
    description: "Add teammates beyond your plan's admin seats.",
  },
];

export const GST_RATE = 0.18;

/** What the plan's subscription costs per month (a yearly plan spread over 12 months), in INR. */
export function subscriptionPerMonth(plan: OfficePlan, billing: Billing): number {
  return billing === "yearly" ? plan.yearly / 12 : plan.monthly;
}

/** Months free when paying yearly instead of monthly (e.g. 9,990 vs 12 × 999 → 2). */
export function monthsFreeYearly(plan: OfficePlan): number {
  if (plan.monthly <= 0) return 0;
  return Math.round(12 - plan.yearly / plan.monthly);
}

export function fitsPlan(plan: OfficePlan, members: number): boolean {
  return plan.memberLimit === null || members <= plan.memberLimit;
}

export interface PlanCost {
  plan: OfficePlan;
  subscription: number;
  fees: number;
  total: number;
  eligible: boolean;
}

/** Monthly cost of each plan for an office with these sales and members (before GST and gateway charges). */
export function planCosts(monthlySales: number, members: number, billing: Billing): PlanCost[] {
  const sales = Math.max(0, monthlySales);
  return OFFICE_PLANS.map((plan) => {
    const subscription = subscriptionPerMonth(plan, billing);
    const fees = sales * plan.saleFee;
    return { plan, subscription, fees, total: subscription + fees, eligible: fitsPlan(plan, members) };
  });
}

/** The cheapest plan the office fits; on a tie, the plan with more features (later in the list). */
export function cheapestPlan(monthlySales: number, members: number, billing: Billing): PlanCost {
  const costs = planCosts(monthlySales, members, billing).filter((c) => c.eligible);
  return costs.reduce((best, c) => (c.total <= best.total ? c : best));
}

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function formatInr(amount: number): string {
  return inr.format(Math.round(amount));
}
