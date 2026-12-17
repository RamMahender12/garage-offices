/**
 * The payouts dashboard's sums, from an office's paid orders (GET /feed/founder/invoices).
 *
 * The API has the orders but not the settlements, so "payout" here is an estimate: paid sales minus the Garage fee of
 * the office's plan (lib/pricing.ts). Payment-gateway charges and GST aren't taken off.
 */

export const ITEM_TYPES = [
  { id: "channel", label: "Communities" },
  { id: "course", label: "Courses" },
  { id: "workshop", label: "Workshops & events" },
  { id: "product", label: "Digital products" },
] as const;
export type ItemType = (typeof ITEM_TYPES)[number]["id"];

/** One paid order. `totalAmount` is in the smallest currency unit (paise/cents). */
export interface PaidOrder {
  _id: string;
  invoiceNumber: string;
  totalAmount: number;
  itemCurrency: string;
  customerName: string | null;
  customerEmail: string | null;
  createdAt: string;
  paidAt: string | null;
  itemType: ItemType;
}

export interface CurrencyTotals {
  currency: string;
  orders: number;
  gross: number;
  fee: number;
  payout: number;
  last30: number;
  byType: Record<ItemType, number>;
}

const DAY = 24 * 60 * 60 * 1000;

/** Totals per currency, in whole units (₹, $), biggest earner first. */
export function summarize(orders: PaidOrder[], saleFee: number, now = Date.now()): CurrencyTotals[] {
  const byCurrency = new Map<string, CurrencyTotals>();
  for (const o of orders) {
    const currency = (o.itemCurrency || "INR").toUpperCase();
    let t = byCurrency.get(currency);
    if (!t) {
      t = { currency, orders: 0, gross: 0, fee: 0, payout: 0, last30: 0, byType: { channel: 0, course: 0, workshop: 0, product: 0 } };
      byCurrency.set(currency, t);
    }
    const amount = o.totalAmount / 100;
    t.orders += 1;
    t.gross += amount;
    t.byType[o.itemType] += amount;
    if (now - new Date(o.paidAt || o.createdAt).getTime() <= 30 * DAY) t.last30 += amount;
  }
  return [...byCurrency.values()]
    .map((t) => {
      const fee = Math.round(t.gross * saleFee * 100) / 100;
      return { ...t, fee, payout: Math.round((t.gross - fee) * 100) / 100 };
    })
    .sort((a, b) => b.gross - a.gross);
}

export function formatMoney(amount: number, currency: string): string {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
}
