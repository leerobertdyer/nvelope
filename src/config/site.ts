/**
 * Central place for site-wide constants and per-route SEO metadata.
 *
 * Why this file exists: title/description/canonical tags used to be hardcoded
 * separately in `index.html`, each page component, and (after this change)
 * `scripts/generate-static-routes.mjs`. Keeping one source of truth means
 * updating a page's title or description in one spot updates the client-side
 * tag swap (`src/hooks/usePageMeta.ts`) *and* the build-time static HTML
 * shells together, so they can't drift out of sync.
 *
 * To add a new route: add an entry to `ROUTE_META` with its path, title, and
 * description, then register the route in `src/App.tsx`. If it should get a
 * build-time static HTML shell (for crawlers/link previews), also add it to
 * the `STATIC_ROUTES` list in `scripts/generate-static-routes.mjs`.
 */

export const APP_STORE_ID = "6794966079";
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;

/** Canonical production origin. Always use this (not `window.location`) when building absolute URLs for meta tags, so they're correct even during local dev or previews. */
export const SITE_URL = "https://www.nvelopes.app";

export const SUPPORT_EMAIL = "lee.dyer.dev@gmail.com";

/** Default Open Graph / Twitter preview image, 1200x630, used unless a route sets its own `ogImage`. */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-preview.png`;

export interface RouteMeta {
  /** Route path as registered in `src/App.tsx`. Must start with "/". */
  path: string;
  /** Rendered as `<title>` and `og:title` / `twitter:title`. */
  title: string;
  /** Rendered as `<meta name="description">` and `og:description` / `twitter:description`. Keep under ~160 characters. */
  description: string;
  /** Overrides `DEFAULT_OG_IMAGE` for this route when set. */
  ogImage?: string;
}

/**
 * One entry per indexable, user-facing route. Order here also drives the
 * order routes appear in `public/sitemap.xml`.
 *
 * Intentionally excludes `/i/:token` and `/invite/:token` (per-invite dynamic
 * pages with no SEO value) and `/help` (redirect alias of `/support`).
 */
export const ROUTE_META: RouteMeta[] = [
  {
    path: "/",
    title: "Nvelopes: Envelope Budgeting App",
    description:
      "Grandpa-approved envelope budgeting for your iPhone. Track bills, pay off debt with the snowball method, and share a budget with your partner — free.",
  },
  {
    path: "/guides",
    title: "Budgeting Guides | Nvelopes",
    description:
      "Plain-language guides to envelope budgeting and the debt snowball method, plus how to put them to work in Nvelopes.",
  },
  {
    path: "/how-envelope-budgeting-works",
    title: "How Envelope Budgeting Works | Nvelopes",
    description:
      "A step-by-step guide to envelope budgeting (aka cash stuffing): splitting pay into envelopes, covering bills, and budgeting as a couple.",
  },
  {
    path: "/debt-snowball-explained",
    title: "Debt Snowball Method Explained | Nvelopes",
    description:
      "How the debt snowball method works: pay off your smallest debts first, roll payments forward, and get out of debt faster.",
  },
  {
    path: "/support",
    title: "Help & FAQ | Nvelopes",
    description:
      "Answers to common Nvelopes questions: syncing, shared budgets, deleting your account, and how to get in touch.",
  },
  {
    path: "/feedback",
    title: "Feedback | Nvelopes",
    description: "Send feedback or a rating for Nvelopes directly to the developer.",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Nvelopes",
    description: "Nvelopes' privacy policy: what data we collect, how it's used, and your choices.",
  },
];

/** Looks up metadata for a route path, falling back to the home page entry if not found. */
export function getRouteMeta(path: string): RouteMeta {
  return ROUTE_META.find((route) => route.path === path) ?? ROUTE_META[0];
}
