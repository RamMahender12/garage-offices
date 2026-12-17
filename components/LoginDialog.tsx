"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Loader2, Mail, X } from "lucide-react";
import { GARAGE_API_URL, GARAGE_APP_URL } from "@/lib/links";
import { getSession, saveSession } from "@/lib/session";

/**
 * The Garage login as a popup, done here like the OTC and seller sites do it: email → 6-digit code, through the same
 * /auth/request-otp and /auth/verify-otp the Garage app uses. The session is kept on this site (lib/session.ts).
 *
 * Every "Sign in" / "Start for free" stays a plain link to the app's /login (so it still works without JavaScript);
 * this catches clicks on those links and opens the popup instead, while nobody is signed in here.
 */
const APP_ORIGIN = new URL(GARAGE_APP_URL).origin;

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${GARAGE_API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || data?.message || `Something went wrong (${res.status})`);
  return data as T;
}

export default function LoginDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendAt, setResendAt] = useState(0);
  const [now, setNow] = useState(0);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (getSession()) return;
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href);
      if (url.origin !== APP_ORIGIN || url.pathname !== "/login") return;
      e.preventDefault();
      setStep("email");
      setCode("");
      setError("");
      ref.current?.showModal();
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (step !== "code") return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [step]);
  const secondsLeft = Math.max(0, Math.ceil((resendAt - now) / 1000));

  async function sendCode(e?: FormEvent, isResend = false) {
    e?.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!cleaned || loading) return;
    setLoading(true);
    setError("");
    try {
      await post("/auth/request-otp", isResend ? { email: cleaned, isResend } : { email: cleaned });
      setEmail(cleaned);
      setStep("code");
      setResendAt(Date.now() + 60_000);
      setNow(Date.now());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send the code. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function verify(e: FormEvent) {
    e.preventDefault();
    if (code.length !== 6 || loading) return;
    setLoading(true);
    setError("");
    try {
      const data = await post<{ token?: string }>("/auth/verify-otp", { email, code });
      if (!data.token) throw new Error("Could not sign you in. Please contact support.");
      saveSession({ token: data.token, email });
      ref.current?.close();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid code. Please try again.");
      setCode("");
    } finally {
      setLoading(false);
    }
  }

  const input =
    "h-12 w-full rounded-xl border border-[#d9d1bd] bg-white text-[15px] text-[#17150f] outline-none placeholder:text-[#a39d8f] focus:border-[#17150f]";
  const button =
    "inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#17150f] text-[14px] font-semibold text-white transition-colors hover:bg-[#2b281f] disabled:opacity-50";

  return (
    <dialog
      ref={ref}
      aria-labelledby="login-title"
      className="m-auto w-[calc(100%-2.5rem)] max-w-[420px] rounded-[24px] border border-[#ebe4d3] bg-[#fbf8f1] p-0 text-[#17150f] shadow-2xl backdrop:bg-[#17150f]/50"
    >
      <div className="relative p-7">
        <button
          type="button"
          aria-label="Close"
          onClick={() => ref.current?.close()}
          className="absolute right-4 top-4 rounded-full p-2 text-[#6b665c] hover:bg-[#17150f]/5"
        >
          <X className="h-4 w-4" />
        </button>

        {step === "email" ? (
          <form onSubmit={sendCode} className="flex flex-col gap-5">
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
                  className={`${input} pl-10 pr-4`}
                />
              </div>
            </label>
            {error && (
              <p role="alert" className="text-[13px] text-[#b42318]">
                {error}
              </p>
            )}
            <button type="submit" disabled={!email.trim() || loading} className={button}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send code"}
            </button>
          </form>
        ) : (
          <form onSubmit={verify} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <h2 id="login-title" className="text-[22px] font-bold tracking-[-0.5px]">
                Enter your code
              </h2>
              <p className="text-[14px] text-[#6b665c]">
                We sent a 6-digit code to <span className="break-all font-semibold text-[#17150f]">{email}</span>.
              </p>
            </div>
            <input
              autoFocus
              inputMode="numeric"
              autoComplete="one-time-code"
              aria-label="6-digit code"
              placeholder="••••••"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className={`${input} px-4 text-center text-[22px] tracking-[0.5em]`}
            />
            {error && (
              <p role="alert" className="text-[13px] text-[#b42318]">
                {error}
              </p>
            )}
            <button type="submit" disabled={code.length !== 6 || loading} className={button}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Verify and continue"}
            </button>
            <div className="flex items-center justify-between text-[13px] text-[#6b665c]">
              <button
                type="button"
                onClick={() => {
                  setStep("email");
                  setCode("");
                  setError("");
                }}
                className="inline-flex items-center gap-1.5 hover:text-[#17150f]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Different email
              </button>
              <button
                type="button"
                disabled={secondsLeft > 0 || loading}
                onClick={() => sendCode(undefined, true)}
                className="hover:text-[#17150f] disabled:opacity-50"
              >
                {secondsLeft > 0 ? `Resend in ${secondsLeft}s` : "Resend code"}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
