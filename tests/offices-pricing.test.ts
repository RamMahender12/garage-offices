import { describe, expect, it } from "vitest";
import {
  OFFICE_PLANS,
  cheapestPlan,
  fitsPlan,
  monthsFreeYearly,
  planCosts,
  subscriptionPerMonth,
} from "@/lib/pricing";

const plan = (id: string) => OFFICE_PLANS.find((p) => p.id === id)!;

describe("subscriptionPerMonth", () => {
  it("spreads a yearly price over 12 months", () => {
    expect(subscriptionPerMonth(plan("creator"), "monthly")).toBe(999);
    expect(subscriptionPerMonth(plan("creator"), "yearly")).toBeCloseTo(832.5);
    expect(subscriptionPerMonth(plan("starter"), "yearly")).toBe(0);
  });
});

describe("monthsFreeYearly", () => {
  it("is 2 months for the paid plans and 0 for the free one", () => {
    expect(monthsFreeYearly(plan("creator"))).toBe(2);
    expect(monthsFreeYearly(plan("business"))).toBe(2);
    expect(monthsFreeYearly(plan("starter"))).toBe(0);
  });
});

describe("fitsPlan", () => {
  it("caps Starter at 100 members", () => {
    expect(fitsPlan(plan("starter"), 100)).toBe(true);
    expect(fitsPlan(plan("starter"), 101)).toBe(false);
    expect(fitsPlan(plan("business"), 100000)).toBe(true);
  });
});

describe("planCosts", () => {
  it("adds the plan's fee on sales to its subscription", () => {
    const [starter, creator, business] = planCosts(50000, 50, "monthly");
    expect(starter.total).toBe(4000);
    expect(creator.total).toBe(999 + 1500);
    expect(business.total).toBe(3999);
  });
  it("treats negative sales as zero", () => {
    expect(planCosts(-100, 10, "monthly")[0].fees).toBe(0);
  });
});

describe("cheapestPlan", () => {
  it("keeps a small office on the free plan", () => {
    expect(cheapestPlan(5000, 50, "monthly").plan.id).toBe("starter");
  });
  it("moves to Creator once fees outweigh the subscription", () => {
    expect(cheapestPlan(50000, 50, "monthly").plan.id).toBe("creator");
  });
  it("moves to Business for a large office", () => {
    expect(cheapestPlan(300000, 500, "monthly").plan.id).toBe("business");
  });
  it("never picks Starter above its member limit", () => {
    expect(cheapestPlan(0, 500, "monthly").plan.id).toBe("creator");
  });
});
