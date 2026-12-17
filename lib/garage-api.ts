import { GARAGE_API_URL } from "@/lib/links";
import { ITEM_TYPES, type PaidOrder } from "@/lib/payouts";

/** A call to the Garage API, with this site's session token when given. Throws the API's own error message. */
export async function garageApi<T>(path: string, init: { method?: string; body?: unknown; token?: string } = {}): Promise<T> {
  const res = await fetch(`${GARAGE_API_URL}${path}`, {
    method: init.method || (init.body ? "POST" : "GET"),
    headers: {
      "Content-Type": "application/json",
      ...(init.token ? { Authorization: `Bearer ${init.token}` } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw Object.assign(new Error(data?.error || data?.message || `Something went wrong (${res.status})`), {
      status: res.status,
    });
  }
  return data as T;
}

/** An office as /auth/me lists it. */
export interface MyOffice {
  id: string;
  name: string;
  icon: string;
  role: string;
  planSlug: string | null;
  planName: string | null;
  joinedAt?: string;
  /** Garage HQ, the office everyone is in. */
  parent?: boolean;
  guest?: boolean;
  /** "pending" while the office hasn't approved the visitor's request to join yet. */
  status?: "active" | "pending";
}

export interface Me {
  id: string;
  email: string;
  name?: string;
  organizations: MyOffice[];
}

export const getMe = (token: string) => garageApi<{ user: Me }>("/auth/me", { token }).then((r) => r.user);

/** A token for one of the visitor's offices — the same call the Garage app and seller site make on choosing one. */
export const selectOffice = (token: string, userId: string, orgId: string) =>
  garageApi<{ token: string }>("/auth/select-org", { token, body: { userId, orgId } }).then((r) => r.token);

/** Office categories for the create form. */
export const getCategories = () =>
  garageApi<{ categories: string[] }>("/org/categories").then((r) => r.categories || []);

/**
 * Create an office on the free Starter plan — the same three calls as the Garage app's office creation:
 * create it, get a token for it, subscribe it to Starter. Returns the new office's id and token.
 */
export async function createStarterOffice(token: string, office: { name: string; category?: string; description?: string }) {
  const me = await getMe(token);
  const { org } = await garageApi<{ org: { _id: string } }>("/org/create-first-time", {
    token,
    body: { userId: me.id, ...office },
  });
  const { token: officeToken } = await garageApi<{ token: string }>("/auth/token-after-org", {
    token,
    body: { userId: me.id, orgId: org._id },
  });
  await garageApi(`/checkout/office/${org._id}/subscribe`, { token: officeToken, body: { planSlug: "starter" } });
  return { orgId: org._id, token: officeToken };
}

/**
 * Every paid order of an office, newest first, across its communities, courses, workshops and digital products —
 * the founder Orders data the Garage app shows (GET /feed/founder/invoices, 100 a page).
 * ponytail: pages through up to 1,000 orders per item type; past that the totals need a backend sum endpoint.
 */
export async function getPaidOrders(token: string, orgId: string): Promise<PaidOrder[]> {
  const LIMIT = 100;
  const MAX_PAGES = 10;
  const perType = await Promise.all(
    ITEM_TYPES.map(async ({ id: itemType }) => {
      const rows: PaidOrder[] = [];
      for (let page = 0; page < MAX_PAGES; page++) {
        const params = new URLSearchParams({ orgId, itemType, status: "paid", limit: String(LIMIT), skip: String(page * LIMIT) });
        const r = await garageApi<{ invoices: Omit<PaidOrder, "itemType">[]; hasMore: boolean }>(
          `/feed/founder/invoices?${params}`,
          { token }
        );
        rows.push(...r.invoices.map((i) => ({ ...i, itemType })));
        if (!r.hasMore) break;
      }
      return rows;
    })
  );
  return perType.flat().sort((a, b) => (b.paidAt || b.createdAt).localeCompare(a.paidAt || a.createdAt));
}
