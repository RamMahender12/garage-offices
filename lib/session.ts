"use client";

import { useEffect, useState } from "react";

/**
 * This site's own Garage session, like the OTC and seller sites keep theirs: the token /auth/verify-otp returns,
 * saved in this site's localStorage by the login popup (components/LoginDialog.tsx).
 */
const TOKEN_KEY = "garage_offices_tok";
const EMAIL_KEY = "garage_offices_email";
const CHANGED = "garage-offices:session";

export type Session = { token: string; email: string };

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem(TOKEN_KEY);
  return token ? { token, email: localStorage.getItem(EMAIL_KEY) || "" } : null;
}

export function saveSession({ token, email }: Session) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(EMAIL_KEY, email);
  window.dispatchEvent(new Event(CHANGED));
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(EMAIL_KEY);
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
