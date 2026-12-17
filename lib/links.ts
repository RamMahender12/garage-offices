/**
 * Where this site's buttons go.
 *
 * "Sign in" and "Start for free" stay on this site: they open the dashboard (/dashboard). Signed out, the login
 * popup (components/LoginDialog.tsx) catches the click and opens the dashboard once the code checks out.
 * "Start for free" opens the dashboard too: creating the office if there isn't one yet, and offering to add the chosen
 * template to it. One office holds many templates.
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

/** "Start for free": the dashboard, offering to add `template` to the office (created first, on Starter, if need be). */
export function startFreeHref({ template }: StartOptions = {}): string {
  return template ? `${DASHBOARD_PATH}?${new URLSearchParams({ template })}` : DASHBOARD_PATH;
}

/** "Sign in": the dashboard. */
export const SIGN_IN_HREF = DASHBOARD_PATH;

/** "Talk to us": the app's demo-booking page. */
export const TALK_HREF = `${GARAGE_APP_URL}/book-demo`;

/** Garage's privacy policy. */
export const PRIVACY_HREF = `${GARAGE_APP_URL}/privacy`;
