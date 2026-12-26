# Cloudflare SEO Review

This review uses repository evidence only. It does not verify current Google index state, backlinks, production redirect responses, or Search Console data. Do not change canonicals, remove pages, or redirect routes solely from this report; compare current production crawl and Search Console first.

## Canonical URL discrepancies

| Page route | Current canonical | Destination exists? | Evidence and recommendation |
|---|---|---|---|
| /8th-cpc/insights/factors-affecting-8th-pay-commission | /blog/factors-affecting-8th-pay-commission | No matching blog route exists. | The sitemap, homepage, and internal article links use the insights route. No redirect to/from the blog URL is declared. Verify production index and backlink data; then decide whether to correct the canonical to the existing route or preserve a legacy blog URL through a deliberate route/redirect. |
| /8th-cpc/insights/history-of-pay-commission-india | /blog/history-of-pay-commission-india | No matching blog route exists. | The sitemap, homepage, and internal links use the insights route. No related redirect is declared. Verify production index/backlinks before choosing a canonical or adding any redirect. |
| /8th-cpc/insights/most-probable-fitment-factor-8th-cpc | /blog/expected-fitment-factor-8th-cpc | No matching blog route exists. | Sitemap, homepage, insights listing, and article links use the insights route. No related redirect is declared. Verify production index/backlinks before choosing a canonical or adding any redirect. |

No canonical values were changed.

## Duplicate questions-analysis routes

Two routes exist:

- /8th-cpc/insights/8th-cpc-questions-analysis in app/8th-cpc/insights/8th-cpc-questions-analysis/page.js
- /blog/8th-cpc-questions-analysis in app/blog/8th-cpc-questions-analysis/page.js

Repository inspection shows matching title, description, canonical and matching question data/content at the start of both files. The insights page canonicalizes to the blog route; the blog route exists. The sitemap lists the insights route but omits the canonical blog route. The insights listing links to the insights route; other internal links also use the insights route. This is a clear duplicate-content and canonical consolidation issue.

Preserve both routes until production traffic, backlinks, indexed URL, and response behavior are checked. If the blog URL is intended, update the sitemap to the blog URL and decide whether the insights URL should remain a canonicalized duplicate or return a permanent redirect. If the insights URL is preferred, update canonical and sitemap together after review. Do not delete or redirect either route without evidence.

## Sitemap and robots findings

app/sitemap.js contains 27 hard-coded URLs. Comparing it with the 31 fixed page routes:

- Invalid URL: /ltc-entigittlement is misspelled; the actual route is /ltc-entitlement.
- Omitted routes: /contact, /privacy-policy, /terms, and /blog/8th-cpc-questions-analysis. The typo also means the real /ltc-entitlement route is omitted.
- The factors-affecting, history, and most-probable-fitment entries reference existing route paths, but their canonicals point to nonexistent blog paths.
- The insights questions-analysis route exists and is in the sitemap, but canonicalizes to the separate duplicate blog route.

Contact inclusion should be explicitly reviewed: it is a public page but may not be intended as a search landing page. Privacy and terms inclusion should also be intentional. For other omissions, compare current sitemap/index state and chosen canonical URLs. Every sitemap URL should resolve successfully or intentionally redirect and should align with the selected canonical URL.

app/robots.js allows all user agents and references https://8cpccalculator.com/sitemap.xml. Preserve and verify the exported /robots.txt response.

## Redirects and host behavior

next.config.mjs declares permanent redirects:

- /8th-cpc-arrear to /8th-cpc-arrear-calculator
- /arrear-calculator to /8th-cpc-arrear-calculator
- www.8cpccalculator.com to HTTPS apex, with path retained

These declarations were inspected but production HTTP responses were not fetched. There are no declared redirects for the three nonexistent blog canonical destinations. A canonical tag does not itself redirect requests. Keep the two arrear 301s using Cloudflare Pages redirects. Use a host-based Cloudflare redirect for www-to-apex and preserve query/path.

## Metadata, headers, schema, and assets

- app/layout.js sets the homepage canonical, title/description, Google verification, Open Graph/Twitter metadata, and index/follow robots metadata. It emits WebApplication JSON-LD.
- Several article routes include Article or BreadcrumbList JSON-LD. Check raw exported HTML for each route.
- X-Robots-Tag: index, follow currently comes from next.config.mjs headers and must move to Cloudflare _headers. Verify HTML and static file responses at the edge.
- app/robots.js and app/sitemap.js should emit /robots.txt and /sitemap.xml in the static artifact.
- Logo, favicon variants, Apple touch icon, and PDF are present under public/. Verify copied files, response types, and successful browser access.

## SEO migration recommendations

1. Capture a current production crawl and Search Console URL/index/canonical data.
2. Review the three canonical targets that do not exist using index and backlink evidence; do not change them automatically.
3. Resolve the duplicate questions-analysis canonical and sitemap mismatch as one coordinated decision.
4. Review sitemap destinations, the entitlement typo, and explicit contact inclusion.
5. On Cloudflare preview, compare status, redirect chain, host normalization, headers, raw HTML metadata, schema, links, sitemap and robots behavior.
6. After cutover, monitor Search Console for crawl errors, canonical selection changes, indexing loss and sitemap processing. Keep Vercel available during validation.
