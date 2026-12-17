import { GARAGE_API_URL } from "@/lib/links";

/**
 * Garage-wide counts for the investors page, from the Garage API's public stats (/discover/stats and
 * /public/tracker-stats, the same numbers the Garage login page shows). Read on the server, at most once an hour.
 * Null when the API can't be reached, and the page then leaves the numbers out rather than show stale or made-up ones.
 */
export interface Traction {
  offices: number;
  members: number;
  founders: number;
  joinedThisMonth: number;
  cities: number;
  countries: number;
}

export async function getTraction(): Promise<Traction | null> {
  try {
    const get = (path: string) =>
      fetch(`${GARAGE_API_URL}${path}`, { next: { revalidate: 3600 } }).then((r) => (r.ok ? r.json() : Promise.reject()));
    const [discover, tracker] = await Promise.all([get("/discover/stats"), get("/public/tracker-stats")]);
    const s = tracker.stats;
    return {
      offices: discover.offices,
      members: discover.members,
      founders: s.founders,
      joinedThisMonth: discover.joinedThisMonth,
      cities: s.cities,
      countries: s.countries,
    };
  } catch {
    return null;
  }
}
