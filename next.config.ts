import { readFileSync } from "node:fs";

import type { NextConfig } from "next";

type RedirectEntry = { from: string; to: string; permanent: boolean };

/**
 * Cutover redirects from the decommissioned old site — a checked-in file rather
 * than a CMS table (§9 of the backend plan). Entries with an empty `to` are
 * placeholders written by `scripts/generate-redirect-map.ts` and are skipped, so
 * a partially mapped file never ships a redirect to nowhere.
 */
function loadRedirects(): RedirectEntry[] {
  try {
    const file = JSON.parse(readFileSync("./redirect-map.json", "utf8")) as {
      redirects?: RedirectEntry[];
    };
    return (file.redirects ?? []).filter(
      (entry) => entry.from?.startsWith("/") && entry.to?.trim(),
    );
  } catch {
    return [];
  }
}

/**
 * The CSP ships report-only until it has been watched on production: the admin
 * PUTs uploads straight to R2 and the site embeds the OSM map, and a wrong
 * directive there fails silently for the client. Once the browser console is
 * clean on every page and an upload works, rename the header to enforce it.
 *
 * `'unsafe-inline'` scripts are required by Next's inline bootstrap without a
 * nonce; `'unsafe-eval'` only in dev, for React's debugging tools.
 */
const csp = [
  "default-src 'self'",
  // googletagmanager.com only ever loads after analytics consent.
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  "connect-src 'self' https://*.r2.cloudflarestorage.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  // 'self': the CMS editor frames its own preview (/admin/preview/*).
  "frame-src 'self' https://www.openstreetmap.org",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Content-Security-Policy-Report-Only", value: csp },
];

/**
 * Images live in R2 behind a Cloudflare custom domain, so resizing happens
 * there (see `src/lib/image-loader.ts`) instead of in Vercel's optimizer.
 * The loader applies to every `next/image`, and passes local assets through.
 */
const nextConfig: NextConfig = {
  // Read from disk at request time by `lib/admin-manual.ts`; listed so the
  // file is bundled with the route's serverless function.
  outputFileTracingIncludes: {
    "/admin/instrukcja": ["./src/content/admin-manual.md"],
  },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The CMS preview is shown inside the editor's iframe, on the same
      // origin. Everything else stays unframeable. Later entries win, so
      // these two keys override the site-wide DENY / 'none' for this route.
      {
        source: "/admin/preview/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Content-Security-Policy-Report-Only",
            value: csp.replace("frame-ancestors 'none'", "frame-ancestors 'self'"),
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // The new site's own first slugs, renamed before launch. Kept so any
      // link shared from a preview still lands.
      { source: "/artykuly", destination: "/porady", permanent: true },
      { source: "/artykuly/:slug", destination: "/porady/:slug", permanent: true },
      { source: "/pytania", destination: "/faq", permanent: true },
      // Dec 8, 2026: the qualifying consultation before admission was renamed
      // „Konsultacja wstępna”; its first address lived for one day.
      { source: "/cennik/konsultacja-psychiatryczna", destination: "/cennik/konsultacja-wstepna", permanent: true },
      // Dec 9, 2026: the weekend programme is „Terapia weekendowa” (the
      // owner's call), no longer „Oddział dzienny”.
      { source: "/cennik/oddzial-dzienny", destination: "/cennik/terapia-weekendowa", permanent: true },
      // The category pages' folder has no page of its own; someone trimming
      // /porady/kategoria/alkohol back lands on the full list.
      { source: "/porady/kategoria", destination: "/porady", permanent: false },
      // A misspelt address of the Esperal article that Google has seen (Search
      // Console, Dec 2026); it answered 404.
      {
        source: "/porady/wszywska-alkoholowa-esperal",
        destination: "/porady/wszywka-alkoholowa-esperal",
        permanent: true,
      },
      ...loadRedirects().map((entry) => ({
        source: entry.from,
        destination: entry.to,
        permanent: entry.permanent !== false,
      })),
    ];
  },
};

export default nextConfig;
