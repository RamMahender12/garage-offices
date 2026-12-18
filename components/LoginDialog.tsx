"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Loader2, Mail, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { garageApi } from "@/lib/garage-api";
import { DASHBOARD_PATH } from "@/lib/links";
import { getSession, saveSession } from "@/lib/session";

/**
 * The Garage login as a popup, done here like the OTC and seller sites do it: email → 6-digit code, through the same
 * /auth/request-otp and /auth/verify-otp the Garage app uses. The session is kept on this site (lib/session.ts).
 *
 * "Sign in" and "Start for free" are links to the dashboard. While nobody is signed in, this catches clicks on any
 * dashboard link, asks for the email and code, then opens the link.
 */
const post = <T,>(path: string, body: unknown) => garageApi<T>(path, { body });

export default function LoginDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [next, setNext] = useState(DASHBOARD_PATH);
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
      if (url.origin !== window.location.origin || url.pathname !== DASHBOARD_PATH) return;
      e.preventDefault();
      setNext(`${url.pathname}${url.search}`);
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
      router.push(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid code. Please try again.");
      setCode("");
    } finally {
      setLoading(false);
    }
  }

  const input =
    "h-12 w-full rounded-xl border border-line bg-sheet text-[15px] text-ink outline-none placeholder:text-faint focus:border-marker";
  const button =
    "inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-marker text-[14px] font-semibold text-black transition-colors hover:bg-amber disabled:opacity-50";

  return (
    <dialog
      ref={ref}
      aria-labelledby="login-title"
      className="m-auto w-[calc(100%-2.5rem)] max-w-[420px] rounded-[12px] border border-rule bg-sheet p-0 text-ink shadow-2xl backdrop:bg-black/70"
    >
      <div className="relative p-7">
        <button
          type="button"
          aria-label="Close"
          onClick={() => ref.current?.close()}
          className="absolute right-4 top-4 rounded-full p-2 text-graphite hover:bg-ink/5"
        >
          <X className="h-4 w-4" />
        </button>

        {step === "email" ? (
          <form onSubmit={sendCode} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <h2 id="login-title" className="text-[22px] font-bold tracking-[-0.5px]">
                Sign in to Garage
              </h2>
              <p className="text-[14px] text-graphite">We&apos;ll email you a one-time code. No password needed.</p>
            </div>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-graphite">Email</span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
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
              <p role="alert" className="text-[13px] text-danger">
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
              <p className="text-[14px] text-graphite">
                We sent a 6-digit code to <span className="break-all font-semibold text-ink">{email}</span>.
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
              <p role="alert" className="text-[13px] text-danger">
                {error}
              </p>
            )}
            <button type="submit" disabled={code.length !== 6 || loading} className={button}>
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Verify and continue"}
            </button>
            <div className="flex items-center justify-between text-[13px] text-graphite">
              <button
                type="button"
                onClick={() => {
                  setStep("email");
                  setCode("");
                  setError("");
                }}
                className="inline-flex items-center gap-1.5 hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Different email
              </button>
              <button
                type="button"
                disabled={secondsLeft > 0 || loading}
                onClick={() => sendCode(undefined, true)}
                className="hover:text-ink disabled:opacity-50"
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
