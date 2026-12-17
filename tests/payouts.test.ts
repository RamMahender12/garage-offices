import { describe, expect, it } from "vitest";
import { summarize, type PaidOrder } from "@/lib/payouts";

const NOW = new Date("2026-12-17T12:00:00Z").getTime();
const order = (o: Partial<PaidOrder>): PaidOrder => ({
  _id: Math.random().toString(),
  invoiceNumber: "INV",
  totalAmount: 0,
  itemCurrency: "INR",
  customerName: null,
  customerEmail: null,
  createdAt: "2026-12-10T00:00:00Z",
  paidAt: null,
  itemType: "course",
  ...o,
});

describe("summarize", () => {
  it("adds paid orders up per currency in whole units and takes off the plan's fee", () => {
    const [inr] = summarize(
      [order({ totalAmount: 99900, itemType: "course" }), order({ totalAmount: 50000, itemType: "product" })],
      0.08,
      NOW
    );
    expect(inr).toMatchObject({ currency: "INR", orders: 2, gross: 1499, fee: 119.92, payout: 1379.08 });
    expect(inr.byType).toEqual({ channel: 0, course: 999, workshop: 0, product: 500 });
  });

  it("keeps currencies apart, biggest first", () => {
    const totals = summarize(
      [order({ totalAmount: 1000, itemCurrency: "USD" }), order({ totalAmount: 500000, itemCurrency: "inr" })],
      0,
      NOW
    );
    expect(totals.map((t) => [t.currency, t.gross, t.payout])).toEqual([
      ["INR", 5000, 5000],
      ["USD", 10, 10],
    ]);
  });

  it("counts the last 30 days by when the order was paid", () => {
    const [t] = summarize(
      [
        order({ totalAmount: 10000, paidAt: "2026-12-01T00:00:00Z" }),
        order({ totalAmount: 20000, createdAt: "2026-12-01T00:00:00Z", paidAt: "2026-10-01T00:00:00Z" }),
      ],
      0,
      NOW
    );
    expect(t.gross).toBe(300);
    expect(t.last30).toBe(100);
  });

  it("is empty with no orders", () => {
    expect(summarize([], 0.08, NOW)).toEqual([]);
  });
});
