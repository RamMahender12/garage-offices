"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Loader2, Mail, X } from "lucide-react";
import { GARAGE_API_URL, GARAGE_APP_URL, verifyHref } from "@/lib/links";

/**
 * The Garage login, started in a popup: the visitor enters their email here and we send the one-time code with the
 * same /auth/request-otp the app's /login uses. Then the app's own code page (/verify) opens, as it does after the
 * app's /login, and the visitor enters the code there. The code is checked in the app, so the session lands in the app.
 *
 * Every "Sign in" / "Start for free" stays a plain link to the app's /login (so it still works without JavaScript);
 * this catches clicks on those links and opens the popup instead.
 */
const APP_ORIGIN = new URL(GARAGE_APP_URL).origin;

export default function LoginDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [loginHref, setLoginHref] = useState(`${GARAGE_APP_URL}/login`);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href);
      if (url.origin !== APP_ORIGIN || url.pathname !== "/login") return;
      e.preventDefault();
      setLoginHref(url.href);
      setError("");
      ref.current?.showModal();
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  async function sendCode(e: FormEvent) {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!cleaned || loading) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${GARAGE_API_URL}/auth/request-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: cleaned }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.message || data?.error || `Something went wrong (${res.status})`);
      }
      window.location.assign(verifyHref(cleaned, loginHref));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send the code. Please try again.");
      setLoading(false);
    }
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="login-title"
      className="m-auto w-[calc(100%-2.5rem)] max-w-[420px] rounded-[24px] border border-[#ebe4d3] bg-[#fbf8f1] p-0 text-[#17150f] shadow-2xl backdrop:bg-[#17150f]/50"
    >
      <form onSubmit={sendCode} className="relative flex flex-col gap-5 p-7">
        <button
          type="button"
          aria-label="Close"
          onClick={() => ref.current?.close()}
          className="absolute right-4 top-4 rounded-full p-2 text-[#6b665c] hover:bg-[#17150f]/5"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="flex flex-col gap-1.5">
          <h2 id="login-title" className="text-[22px] font-bold tracking-[-0.5px]">
            Sign in to Garage
          </h2>
          <p className="text-[14px] text-[#6b665c]">We&apos;ll email you a one-time code. No password needed.</p>
        </div>
        <label className="flex flex-col gap-1.5">
          <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6b665c]">Email</span>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a39d8f]" />
            <input
              type="email"
              required
              autoFocus
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 w-full rounded-xl border border-[#d9d1bd] bg-white pl-10 pr-4 text-[15px] text-[#17150f] outline-none placeholder:text-[#a39d8f] focus:border-[#17150f]"
            />
          </div>
        </label>
        {error && (
          <p role="alert" className="text-[13px] text-[#b42318]">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={!email.trim() || loading}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#17150f] text-[14px] font-semibold text-white transition-colors hover:bg-[#2b281f] disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send code"}
        </button>
      </form>
    </dialog>
  );
}
