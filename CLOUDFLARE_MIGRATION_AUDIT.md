# Cloudflare Pages Migration Audit

## Recommendation

**Static export compatibility: CONDITIONAL. NO-GO for a production DNS cutover today; GO for a migration preview after the listed configuration blockers are addressed.** This repository is suitable in principle for a static Next.js deployment after removing its confirmed unused dynamic salary route and moving redirects/headers to Cloudflare. Static export has not been enabled or built in this audit.

The confirmed unused route `app/salary/[level]/page.js` was removed. Searches found no other repository references to `/salary/`, the dynamic route, or its route file outside the audit documentation. It imported the shared `SalaryCalculator`, which remains in place and is used by existing calculator pages. No other source, formulas, content, metadata, dependencies, or configuration were changed.

All 31 remaining page routes are fixed paths. Inspection found no API routes, route handlers, server actions, request-time Next.js headers/cookies use, environment variable reads, external API fetches, Vercel SDK dependency, or server-only Node imports in application code. Client-side browser APIs are used by client components and are compatible with static hosting when verified after hydration.

## Static export findings

`output: 'export'` is feasible after addressing these current incompatibilities:

1. `next.config.mjs` has `redirects()` and `headers()`. Recreate these behaviors using Cloudflare Pages `_redirects`/`_headers` and an edge redirect rule for the `www` hostname. Remove the Next.js config functions when export is enabled, since static hosting cannot execute them as Next runtime behavior.
2. `components/layout/Header.js` uses `next/image` for `/logo.png`. Set the image to use static-compatible unoptimized serving or a compatible static loader; the default Next image optimizer endpoint requires runtime support.
3. No `output: 'export'` has been enabled and no export build was run. After addressing the above, build with `npm run build`, verify `out/`, and inspect route HTML and asset responses before considering cutover.

The dynamic `/salary/[level]` route was the only dynamic path and is now removed as authorized. No replacement route or redirect was added. The homepage calculator and shared `SalaryCalculator` component were not altered.

## Exact future configuration work

| Location | Required migration action |
|---|---|
| `next.config.mjs` | Configure `output: 'export'`; remove Next `redirects()` and `headers()` and make `next/image` static-compatible. |
| `components/layout/Header.js` | Use static-compatible configuration for its existing logo image. |
| `public/_redirects` (new) | Permanent `/8th-cpc-arrear /8th-cpc-arrear-calculator 301` and `/arrear-calculator /8th-cpc-arrear-calculator 301` rules. |
| `public/_headers` (new) | `/*` response header `X-Robots-Tag: index, follow`. Verify on HTML and static assets. |
| Cloudflare DNS / dashboard | Deploy `out`, configure apex + `www` domains and TLS; add a host-matched `www.8cpccalculator.com` → `https://8cpccalculator.com` redirect preserving path and query. `_redirects` alone cannot reliably express a host condition. |
| `app/sitemap.js` | Review and correct missing, misspelled, or noncanonical entries before migration. This is an SEO change and was not applied. |

Recommended Pages settings: build command `npm run build`; output directory `out`; use a Node version verified against Next 16.1.6 and the current Vercel build. No app environment variables were found in source. Do not enable an SPA fallback; Pages should serve generated route files and return a genuine 404 for missing routes.

## Redirects and headers

- `/8th-cpc-arrear` → `/8th-cpc-arrear-calculator`, permanent 301.
- `/arrear-calculator` → `/8th-cpc-arrear-calculator`, permanent 301.
- `www.8cpccalculator.com` → `https://8cpccalculator.com`, preserving paths and query parameters. Configure Cloudflare custom hostnames and a host-based redirect rule (or Worker if necessary). Test both HTTP and HTTPS on root and nested paths.
- Preserve `X-Robots-Tag: index, follow` through `public/_headers` and check live responses for HTML, images, icons, and PDF.

## SEO, assets, and runtime

- `app/robots.js` allows all crawlers and points to `https://8cpccalculator.com/sitemap.xml`. Confirm `/robots.txt` and `/sitemap.xml` are emitted and served with correct content types.
- `app/sitemap.js` includes a nonexistent typo `/ltc-entigittlement` rather than `/ltc-entitlement`; it omits `/contact`, `/privacy-policy`, `/terms`, and `/blog/8th-cpc-questions-analysis`. See the SEO review and route inventory. The sitemap update was not made.
- Existing page metadata, canonicals, JSON-LD and verification token are source-generated and should remain in exported HTML. Three canonical discrepancies point to nonexistent `/blog/...` URLs; do not silently rewrite them. See [CLOUDFLARE_SEO_REVIEW.md](./CLOUDFLARE_SEO_REVIEW.md).
- Static assets present include `public/logo.png`, favicon files, `public/apple-touch-icon.png`, and `public/pdf/7cpc-pay-matrix.pdf`. These should be copied to `out` unchanged. README mentions Geist but no `next/font` import was found.
- No Vercel runtime services, external API dependencies, environment variables, browser storage dependency, or server-only source dependency were found. Source search did find client components using `document`; validate mobile navigation and hydration.

## Testing and risk

Ran the existing tests using `node --test tests/*.test.mjs`: **9 passed, 0 failed**. Node emitted `MODULE_TYPELESS_PACKAGE_JSON` performance warnings for ES-module utilities because `package.json` does not declare `"type": "module"`; this audit did not change package configuration. No build was run because the current export blockers are known and this request says to stop before implementing static export.

| Risk | Level | Control |
|---|---|---|
| SEO and indexing | High until preview validation | Fix sitemap destinations and decide canonical targets; verify 301s, host normalization, canonical tags, robots directives, sitemap and response headers. |
| Calculator parity | Medium | Run full input/output comparisons against Vercel for all calculator families; passing unit tests cover only existing transport and pension deduction cases. |
| Performance | Medium | Static hosting can reduce origin work, but charts and calculator UI still hydrate client-side. Measure mobile LCP/INP and check console/network errors on preview. |
| Deployment | High until export build | Configure image handling and Cloudflare redirects/headers; then verify every route has real HTML in `out`. |
| Vercel-specific runtime coupling | Low based on source | No runtime integrations found in repository; confirm external Vercel project settings before cutover. |

## Preview gate and route plan

Use [CLOUDFLARE_ROUTE_INVENTORY.md](./CLOUDFLARE_ROUTE_INVENTORY.md) for all 31 routes and route-specific checks. On a Cloudflare preview, confirm each responds with actual page HTML; check titles, descriptions, canonicals, robots, structured data, links, required CSS/JS, assets, and mobile layout. Exercise calculator inputs/results/charts, LTC planner actions, FAQ controls, article navigation, mobile menu, PDF download, back/forward navigation, and browser console. Check all known internal links for 404s.

Also request `/sitemap.xml`, `/robots.txt`, `/logo.png`, `/favicon.ico`, `/favicon-16x16.png`, `/favicon-32x32.png`, `/apple-touch-icon.png`, and `/pdf/7cpc-pay-matrix.pdf`; verify status, content, and MIME type. Verify the two path redirects and all host/protocol combinations. Compare representative calculator outputs to Vercel production and run the existing nine tests.

Do not move production DNS until the export succeeds, all route HTML and static assets are present, redirects and headers match, canonical/sitemap issues have a reviewed disposition, calculator outputs match, and mobile/crawl checks pass.
