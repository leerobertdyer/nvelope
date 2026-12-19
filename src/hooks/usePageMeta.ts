import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DEFAULT_OG_IMAGE, SITE_URL, getRouteMeta } from "../config/site";

/**
 * Keeps `<title>`, the description meta tag, the canonical link, and the
 * Open Graph / Twitter tags in sync with the current route on the client.
 *
 * Why this is needed: this is a single-page app, so React Router swaps pages
 * without a full navigation — the tags Vite put in `index.html` for the
 * first page loaded would otherwise stick around on every route. This hook
 * re-points them to the metadata for whatever route is now active.
 *
 * This only runs after JavaScript executes, so it's not enough on its own
 * for crawlers/link-preview bots that don't run JS. Those are served
 * pre-rendered HTML with the right tags already baked in by
 * `scripts/generate-static-routes.mjs` at build time. Call this hook once,
 * near the top of `App.tsx`, so it updates on every route change.
 */
export function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;
    const ogImage = meta.ogImage ?? DEFAULT_OG_IMAGE;

    document.title = meta.title;

    setMetaByName("description", meta.description);
    setMetaByProperty("og:title", meta.title);
    setMetaByProperty("og:description", meta.description);
    setMetaByProperty("og:url", canonicalUrl);
    setMetaByProperty("og:image", ogImage);
    setMetaByName("twitter:title", meta.title);
    setMetaByName("twitter:description", meta.description);
    setMetaByName("twitter:image", ogImage);

    setCanonicalLink(canonicalUrl);
  }, [pathname]);
}

function setMetaByName(name: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setMetaByProperty(property: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("property", property);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonicalLink(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}
