/**
 * Links from the Garage Offices website into the Garage app.
 *
 * This site is only the public website. Accounts, login and offices live in the Garage app (my.garage.app), so
 * "Sign in" and "Start for free" open the app's own login page. That keeps one login for everything Garage:
 *
 *   /login   enter email or phone  →  /verify   one-time code  →  `redirect`
 *
 * The app carries `redirect` through both steps and only follows paths inside itself (its lib/deeplink.ts
 * `safeRedirect`), so `redirect` here is always a path on the app, never a full URL. A visitor already signed in to
 * the app goes straight to `redirect`; a new account with no office is sent to office creation, keeping `redirect`.
 *
 * "Start for free" lands on the app's office creation (`/organization`), which turns on the free Starter plan when it
 * gets `?plan=starter`. `template` rides along for office creation to preselect.
 */

/** The Garage app. Set NEXT_PUBLIC_GARAGE_APP_URL to point at staging or a local app. */
export const GARAGE_APP_URL = (process.env.NEXT_PUBLIC_GARAGE_APP_URL || "https://my.garage.app").replace(/\/+$/, "");

/** The Garage API the login popup (components/LoginDialog.tsx) sends the one-time code through. */
export const GARAGE_API_URL = (process.env.NEXT_PUBLIC_GARAGE_API_URL || "https://test.garage.app").replace(/\/+$/, "");

/**
 * After the popup has sent the code: the app's own code page (/verify), as the app's login opens it — the email, plus
 * the /login link's `redirect` and other params, which /verify follows once the code checks out.
 */
export function verifyHref(email: string, loginHref: string): string {
  const params = new URLSearchParams(new URL(loginHref, GARAGE_APP_URL).search);
  params.delete("flow"); // only /login reads it
  params.set("email", email);
  return `${GARAGE_APP_URL}/verify?${params.toString()}`;
}

/** Office creation inside the Garage app. */
export const CREATE_OFFICE_PATH = "/organization";

export interface StartOptions {
  /** Template slug from lib/templates.ts. */
  template?: string;
}

/** The app path office creation should open after login: free plan, plus the chosen template. */
export function createOfficePath({ template }: StartOptions = {}): string {
  const params = new URLSearchParams({ plan: "starter" });
  if (template) params.set("template", template);
  return `${CREATE_OFFICE_PATH}?${params.toString()}`;
}

/** "Start for free": the Garage login, then office creation. */
export function startFreeHref(opts: StartOptions = {}): string {
  const params = new URLSearchParams({ flow: "login", redirect: createOfficePath(opts) });
  return `${GARAGE_APP_URL}/login?${params.toString()}`;
}

/** "Sign in": the same Garage login, then the visitor's own home in the app. */
export const SIGN_IN_HREF = `${GARAGE_APP_URL}/login?flow=login`;

/** "Talk to us": the app's demo-booking page. */
export const TALK_HREF = `${GARAGE_APP_URL}/book-demo`;

/** Garage's privacy policy. */
export const PRIVACY_HREF = `${GARAGE_APP_URL}/privacy`;
