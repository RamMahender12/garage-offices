"use client";

import { useEffect, useState } from "react";

/**
 * This site's own Garage session, like the OTC and seller sites keep theirs: the token /auth/verify-otp returns,
 * saved in this site's localStorage by the login popup (components/LoginDialog.tsx), and the office the visitor chose
 * on the dashboard (`orgId`, with the token /auth/select-org gave for it). Signing in again asks for the office again.
 */
const TOKEN_KEY = "garage_offices_tok";
const EMAIL_KEY = "garage_offices_email";
const ORG_KEY = "garage_offices_org";
const CHANGED = "garage-offices:session";

export type Session = { token: string; email: string; orgId?: string };

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem(TOKEN_KEY);
  return token
    ? { token, email: localStorage.getItem(EMAIL_KEY) || "", orgId: localStorage.getItem(ORG_KEY) || undefined }
    : null;
}

export function saveSession({ token, email, orgId }: Session) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(EMAIL_KEY, email);
  if (orgId) localStorage.setItem(ORG_KEY, orgId);
  else localStorage.removeItem(ORG_KEY);
  window.dispatchEvent(new Event(CHANGED));
}

/** Go back to choosing an office, still signed in. */
export function leaveOffice() {
  localStorage.removeItem(ORG_KEY);
  window.dispatchEvent(new Event(CHANGED));
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(EMAIL_KEY);
  localStorage.removeItem(ORG_KEY);
  window.dispatchEvent(new Event(CHANGED));
}

/** The current session; updates on sign-in and sign-out, in this tab and others. */
export function useSession(): Session | null {
  const [session, setSession] = useState<Session | null>(null);
  useEffect(() => {
    const sync = () => setSession(getSession());
    sync();
    window.addEventListener(CHANGED, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGED, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return session;
}
