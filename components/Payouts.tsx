"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { getPaidOrders } from "@/lib/garage-api";
import { ITEM_TYPES, formatMoney, summarize, type PaidOrder } from "@/lib/payouts";

/**
 * An office's payouts: what it has sold (paid orders of its communities, courses, workshops and digital products),
 * the Garage fee of its plan, and the estimated payout, per currency; then the latest orders.
 * `saleFee` is null when the office's plan isn't one this site knows, and then no fee or payout is shown.
 */
export default function Payouts({ token, orgId, saleFee }: { token: string; orgId: string; saleFee: number | null }) {
  const [orders, setOrders] = useState<PaidOrder[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    getPaidOrders(token, orgId)
      .then((o) => !cancelled && setOrders(o))
      .catch((err) => !cancelled && setError(err instanceof Error ? err.message : "Could not load your sales."));
    return () => {
      cancelled = true;
    };
  }, [token, orgId]);

  return (
    <div>
      <h3 className="mb-3 text-[15px] font-semibold">Payouts</h3>
      {error ? (
        <p className="text-[14px] text-[#b42318]">{error}</p>
      ) : !orders ? (
        <div className="flex items-center gap-2 text-[14px] text-[#6b665c]">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading your sales…
        </div>
      ) : orders.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-[#d9d1bd] p-4 text-[14px] text-[#6b665c]">
          No paid orders yet. Your sales and payouts show here once members buy a community, course, workshop or
          digital product.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {summarize(orders, saleFee ?? 0).map((t) => (
            <div key={t.currency} className="flex flex-col gap-3">
              <div className="grid gap-3 sm:grid-cols-4">
                <Figure label={`Sales · ${t.orders} orders`} value={formatMoney(t.gross, t.currency)} />
                <Figure label="Last 30 days" value={formatMoney(t.last30, t.currency)} />
                <Figure
                  label={saleFee === null ? "Garage fee" : `Garage fee (${Math.round(saleFee * 100)}%)`}
                  value={saleFee === null ? "—" : `− ${formatMoney(t.fee, t.currency)}`}
                />
                <Figure
                  label="Est. payout"
                  value={saleFee === null ? "—" : formatMoney(t.payout, t.currency)}
                  strong
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {ITEM_TYPES.filter((it) => t.byType[it.id] > 0).map((it) => (
                  <span key={it.id} className="rounded-full border border-[#ebe4d3] px-3 py-1 text-[13px] text-[#4a463e]">
                    {it.label}: <span className="font-semibold">{formatMoney(t.byType[it.id], t.currency)}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className="overflow-x-auto rounded-2xl border border-[#ebe4d3]">
            <table className="w-full min-w-[520px] text-left text-[13px]">
              <thead className="bg-[#fbf8f1] text-[12px] uppercase tracking-[0.06em] text-[#6b665c]">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Paid</th>
                  <th className="px-4 py-2.5 font-semibold">Customer</th>
                  <th className="px-4 py-2.5 font-semibold">For</th>
                  <th className="px-4 py-2.5 text-right font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 10).map((o) => (
                  <tr key={o._id} className="border-t border-[#ebe4d3]">
                    <td className="whitespace-nowrap px-4 py-2.5 text-[#6b665c]">
                      {new Date(o.paidAt || o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </td>
                    <td className="max-w-[220px] truncate px-4 py-2.5">{o.customerName || o.customerEmail || "—"}</td>
                    <td className="px-4 py-2.5 text-[#6b665c]">{ITEM_TYPES.find((it) => it.id === o.itemType)?.label}</td>
                    <td className="whitespace-nowrap px-4 py-2.5 text-right font-semibold">
                      {formatMoney(o.totalAmount / 100, (o.itemCurrency || "INR").toUpperCase())}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[12px] text-[#a39d8f]">
            Est. payout is sales minus your plan&apos;s Garage fee, before payment-gateway charges and GST.
          </p>
        </div>
      )}
    </div>
  );
}

function Figure({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={strong ? "rounded-2xl bg-[#17150f] p-4 text-white" : "rounded-2xl bg-[#fbf8f1] p-4"}>
      <p className={strong ? "text-[12px] font-semibold uppercase tracking-[0.08em] text-[#f2c230]" : "text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6b665c]"}>
        {label}
      </p>
      <p className="mt-1 text-[18px] font-bold">{value}</p>
    </div>
  );
}
