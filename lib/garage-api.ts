import { GARAGE_API_URL } from "@/lib/links";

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
}

export interface Me {
  id: string;
  email: string;
  name?: string;
  organizations: MyOffice[];
}

export const getMe = (token: string) => garageApi<{ user: Me }>("/auth/me", { token }).then((r) => r.user);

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
