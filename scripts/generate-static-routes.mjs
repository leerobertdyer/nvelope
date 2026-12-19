#!/usr/bin/env node
// @ts-nocheck
/**
 * Post-build step: writes a static HTML shell for every route so crawlers
 * and link-unfurling bots (iMessage, Slack, Reddit, Google) see the right
 * title/description/canonical/OG tags for that specific page, instead of
 * whatever was in `index.html` for the first route someone visited.
 *
 * WHY THIS EXISTS: Nvelopes is a client-side-only single-page app (no
 * server-side rendering). Vite only ever produces one `dist/index.html`.
 * React Router swaps pages in the browser after JavaScript runs, and
 * `src/hooks/usePageMeta.ts` updates the <title>/meta tags at that point —
 * but bots that don't execute JavaScript (most link-preview bots, and many
 * crawlers) only ever see the original `dist/index.html`, meaning every
 * route would otherwise show the home page's title and description.
 *
 * HOW IT WORKS: Vercel serves a matching static file under `dist/` before
 * falling back to the SPA rewrite in vercel.json (`"source": "/(.*)" ->
 * "/index.html"`). So writing `dist/guides/index.html` means a request for
 * `/guides` gets that file's tags directly — no server-side rendering
 * framework needed, just extra static files sitting next to the real one.
 *
 * HOW TO ADD A ROUTE: add it to `ROUTE_META` in `src/config/site.ts` (and to
 * `GUIDES` in `src/data/guides.ts` if it's a guide article) — this script
 * picks up new entries automatically and writes a shell for each one.
 *
 * Run as part of `npm run build` (see package.json). Must run *after*
 * `vite build`, since it reads `dist/index.html` as its template.
 *
 * Imports `src/config/site.ts` and `src/data/guides.ts` directly even
 * though this is a plain .mjs script: Node can execute TypeScript files
 * with only erasable syntax (interfaces, type annotations — no enums or
 * namespaces) natively since Node 22.6, which is exactly what those two
 * files contain. `--experimental-strip-types` in the npm script keeps this
 * working on Node 22.6 - 23.5 too, where it isn't the default yet.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { ROUTE_META, SITE_URL, DEFAULT_OG_IMAGE } from "../src/config/site.ts";
import { GUIDES } from "../src/data/guides.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const distDir = path.join(projectRoot, "dist");

async function main() {
  if (!existsSync(distDir)) {
    throw new Error(
      `dist/ not found at ${distDir} — run "vite build" before this script.`
    );
  }

  const template = await readFile(path.join(distDir, "index.html"), "utf-8");
  const guideSlugs = new Set(GUIDES.map((guide) => guide.slug));

  // "/" already has correct tags baked into index.html by hand (kept in sync
  // with ROUTE_META[0] manually, since it IS dist/index.html — nothing to do).
  const routesToWrite = ROUTE_META.filter((route) => route.path !== "/");

  for (const route of routesToWrite) {
    const slug = route.path.replace(/^\//, "");
    const isGuide = guideSlugs.has(slug);
    const html = renderRouteHtml(template, route, { isGuide });

    const outDir = path.join(distDir, slug);
    await mkdir(outDir, { recursive: true });
    await writeFile(path.join(outDir, "index.html"), html, "utf-8");
    console.log(`[generate-static-routes] wrote dist/${slug}/index.html`);
  }

  await writeFile(path.join(distDir, "sitemap.xml"), renderSitemap(), "utf-8");
  console.log("[generate-static-routes] wrote dist/sitemap.xml");
}

/** @param {string} template @param {{path: string, title: string, description: string, ogImage?: string}} route */
function renderRouteHtml(template, route, { isGuide }) {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const ogImage = route.ogImage ?? DEFAULT_OG_IMAGE;

  let html = template;
  html = html.replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(route.title)}</title>`);
  html = replaceMetaContent(html, 'name="description"', route.description);
  html = html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = replaceMetaContent(html, 'property="og:url"', canonicalUrl);
  html = replaceMetaContent(html, 'property="og:title"', route.title);
  html = replaceMetaContent(html, 'property="og:description"', route.description);
  html = replaceMetaContent(html, 'property="og:image"', ogImage);
  html = replaceMetaContent(html, 'name="twitter:title"', route.title);
  html = replaceMetaContent(html, 'name="twitter:description"', route.description);
  html = replaceMetaContent(html, 'name="twitter:image"', ogImage);

  // The SoftwareApplication JSON-LD (plus its explanatory comment) in
  // index.html describes the app itself, which is only accurate on the home
  // page — swap both for an Article schema + comment on guide pages, or
  // drop them elsewhere so the comment doesn't talk about the wrong page.
  const jsonLd = isGuide ? renderArticleJsonLd(route, canonicalUrl) : null;
  const replacement = jsonLd
    ? `<!-- Structured data (schema.org Article) for this guide. -->\n    <script type="application/ld+json">\n${jsonLd}\n    </script>`
    : "";
  // The leading `<!--\s*Structured data` anchor (rather than a bare `<!--`)
  // matters: index.html has an earlier, unrelated "Open Graph / Facebook"
  // comment, and a lazy match starting from *that* comment's `<!--` would
  // swallow everything up through the JSON-LD script, including all the
  // og:*/twitter:* tags in between.
  html = html.replace(
    /<!--\s*Structured data[\s\S]*?-->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    replacement
  );

  return html;
}

function renderArticleJsonLd(route, canonicalUrl) {
  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: route.title,
      description: route.description,
      url: canonicalUrl,
      author: { "@type": "Person", name: "Lee Dyer" },
    },
    null,
    2
  );
}

/**
 * Replaces the `content="..."` value of the `<meta>` tag containing
 * `attrMatch` (e.g. `name="description"` or `property="og:title"`). Matches
 * the whole tag with `[^>]*` (which spans newlines) rather than assuming a
 * single-line tag, since index.html wraps some meta tags across lines for
 * readability.
 */
function replaceMetaContent(html, attrMatch, content) {
  const tagRe = new RegExp(`<meta\\b[^>]*${attrMatch}[^>]*/?>`);
  return html.replace(tagRe, (tag) =>
    tag.replace(/content="[^"]*"/, `content="${escapeHtml(content)}"`)
  );
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderSitemap() {
  const urls = ROUTE_META.map(
    (route) => `  <url>\n    <loc>${SITE_URL}${route.path}</loc>\n  </url>`
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

main().catch((error) => {
  console.error("[generate-static-routes] failed:", error);
  process.exit(1);
});
