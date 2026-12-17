/**
 * Where this site's buttons go.
 *
 * "Sign in" and "Start for free" stay on this site: they open the dashboard (/dashboard). Signed out, the login
 * popup (components/LoginDialog.tsx) catches the click and opens the dashboard once the code checks out.
 * "Start for free" opens the dashboard's new-office setup, with the chosen template preselected.
 */

/** The Garage app, for the pages this site doesn't have (demo booking, privacy policy). */
export const GARAGE_APP_URL = (process.env.NEXT_PUBLIC_GARAGE_APP_URL || "https://my.garage.app").replace(/\/+$/, "");

/** The Garage API the login popup and the dashboard talk to (lib/garage-api.ts). */
export const GARAGE_API_URL = (process.env.NEXT_PUBLIC_GARAGE_API_URL || "https://test.garage.app").replace(/\/+$/, "");

export const DASHBOARD_PATH = "/dashboard";

export interface StartOptions {
  /** Template slug from lib/templates.ts. */
  template?: string;
}

/** "Start for free": the dashboard's new-office setup, on the free Starter plan. */
export function startFreeHref({ template }: StartOptions = {}): string {
  const params = new URLSearchParams({ new: "1" });
  if (template) params.set("template", template);
  return `${DASHBOARD_PATH}?${params.toString()}`;
}

/** "Sign in": the dashboard. */
export const SIGN_IN_HREF = DASHBOARD_PATH;

/** "Talk to us": the app's demo-booking page. */
export const TALK_HREF = `${GARAGE_APP_URL}/book-demo`;

/** Garage's privacy policy. */
export const PRIVACY_HREF = `${GARAGE_APP_URL}/privacy`;
