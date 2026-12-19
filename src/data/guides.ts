/**
 * Registry of search/SEO guide articles. Used by the Home page "Learn more"
 * preview and the `/guides` index so both stay in sync automatically.
 *
 * To add a new guide:
 * 1. Add an entry here (slug must match the route path, without the leading "/").
 * 2. Add a matching entry to `ROUTE_META` in `src/config/site.ts` (same slug,
 *    with a leading "/") so it gets a title/description.
 * 3. Create the page component under `src/Pages/guides/` and register the
 *    route in `src/App.tsx`.
 * 4. Add the slug to `STATIC_ROUTES` in `scripts/generate-static-routes.mjs`
 *    so crawlers get a pre-rendered HTML shell for it.
 */
export interface Guide {
  /** Route path segment, e.g. "how-envelope-budgeting-works" (no leading slash). */
  slug: string;
  title: string;
  /** One or two sentence summary shown in guide listing cards. */
  summary: string;
}

export const GUIDES: Guide[] = [
  {
    slug: "how-envelope-budgeting-works",
    title: "How Envelope Budgeting Works",
    summary:
      "The classic cash-stuffing method, step by step — and how to run it without the cash.",
  },
  {
    slug: "debt-snowball-explained",
    title: "Debt Snowball Explained",
    summary:
      "Pay off your smallest debts first, roll the payments forward, and build momentum.",
  },
];
