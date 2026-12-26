# Cloudflare Route Inventory

Status meanings: **Static candidate** means the source uses a fixed App Router route and no route-specific runtime feature was found. **Preview verification required** means generated HTML, metadata, assets and behavior have not been validated in an export artifact because export is not enabled. Structured data must be checked in page source; where a route’s schema is not confirmed by source inspection, verify whether it exists and preserve it.

All 31 routes below should generate individual static HTML files after output: 'export' is enabled and an export build succeeds. Each route must be checked for HTTP 200, actual route HTML (no SPA fallback), correct title/description/canonical/robots, internal links, CSS/JS, images/assets, structured data where present, and mobile rendering.

| Route | Source | Status | Route-specific preview checks |
|---|---|---|---|
| / | app/page.js | Static candidate | Root metadata and JSON-LD from root layout; salary calculator inputs/results; shared logo. |
| /7th-cpc-calculator | app/7th-cpc-calculator/page.js | Static candidate | Salary inputs, calculations and charts. |
| /7th-cpc-pay-matrix | app/7th-cpc-pay-matrix/page.js | Static candidate | Matrix controls and PDF link/download. |
| /7th-cpc-pension-calculator | app/7th-cpc-pension-calculator/page.js | Static candidate | Pension outputs and charts. |
| /8th-cpc/insights | app/8th-cpc/insights/page.js | Static candidate | Listing interactions/links; client page. |
| /8th-cpc/insights/8th-cpc-differentiated-pay-structure | app/8th-cpc/insights/8th-cpc-differentiated-pay-structure/page.js | Static candidate | Article HTML, canonical, source links and structured data. |
| /8th-cpc/insights/8th-cpc-questions-analysis | app/8th-cpc/insights/8th-cpc-questions-analysis/page.js | Static candidate | Article HTML, canonical discrepancy and structured data. |
| /8th-cpc/insights/factors-affecting-8th-pay-commission | app/8th-cpc/insights/factors-affecting-8th-pay-commission/page.js | Static candidate | Article HTML, canonical points to nonexistent /blog/...; structured data. |
| /8th-cpc/insights/history-of-pay-commission-india | app/8th-cpc/insights/history-of-pay-commission-india/page.js | Static candidate | Article HTML, canonical points to nonexistent /blog/...; structured data. |
| /8th-cpc/insights/jpmorgan-8th-cpc-report-fitment-factor-arrears | app/8th-cpc/insights/jpmorgan-8th-cpc-report-fitment-factor-arrears/page.js | Static candidate | Article HTML, interactive illustrations, metadata and structured data. |
| /8th-cpc/insights/most-probable-fitment-factor-8th-cpc | app/8th-cpc/insights/most-probable-fitment-factor-8th-cpc/page.js | Static candidate | Article HTML, canonical points to nonexistent /blog/...; internal links. |
| /8th-cpc/insights/nc-jcm-3-833-fitment-factor-calculation | app/8th-cpc/insights/nc-jcm-3-833-fitment-factor-calculation/page.js | Static candidate | Article HTML and client calculator inputs/results. |
| /8th-cpc/insights/when-will-8th-pay-commission-be-implemented | app/8th-cpc/insights/when-will-8th-pay-commission-be-implemented/page.js | Static candidate | Article HTML and interactive arrears estimate table. |
| /8th-cpc-arrear-calculator | app/8th-cpc-arrear-calculator/page.js | Static candidate | Arrear inputs, results, breakdown and mobile tables. |
| /8th-cpc-lok-sabha-questions-answers | app/8th-cpc-lok-sabha-questions-answers/page.js | Static candidate | Article HTML, sources and internal navigation. |
| /8th-cpc-pay-matrix | app/8th-cpc-pay-matrix/page.js | Static candidate | Matrix controls, PDF and mobile layout. |
| /8th-cpc-pension-arrear | app/8th-cpc-pension-arrear/page.js | Static candidate | Pension arrear input/result parity. |
| /8th-cpc-pension-calculator | app/8th-cpc-pension-calculator/page.js | Static candidate | Pension inputs, results, charts and metadata. |
| /8th-cpc-state-wise-consultations | app/8th-cpc-state-wise-consultations/page.js | Static candidate | Article HTML, links, metadata and structured data. |
| /8th-cpc-transport-allowance-calculator | app/8th-cpc-transport-allowance-calculator/page.js | Static candidate | Estimator functionality and existing transport tests. |
| /blog/8th-cpc-questions-analysis | app/blog/8th-cpc-questions-analysis/page.js | Static candidate | Real route and self-canonical; not currently in sitemap. |
| /contact | app/contact/page.js | Static candidate | Contact page content/metadata; explicit sitemap inclusion decision. |
| /latest-8cpc-page | app/latest-8cpc-page/page.js | Static candidate | Update/article links and external sources. |
| /ltc-air-travel-rules | app/ltc-air-travel-rules/page.jsx | Static candidate | FAQ controls, links and mobile rendering. |
| /ltc-entitlement | app/ltc-entitlement/page.jsx | Static candidate | FAQ controls; sitemap currently misspells this path. |
| /ltc-faq | app/ltc-faq/page.jsx | Static candidate | FAQ interactions and page metadata. |
| /ltc-planner | app/ltc-planner/page.jsx, layout.jsx | Static candidate | Planner actions, client state, nested layout metadata. |
| /ltc-rules-central-government | app/ltc-rules-central-government/page.jsx | Static candidate | FAQ interactions and metadata. |
| /pay-fixation-calculator | app/pay-fixation-calculator/page.js | Static candidate | Inputs, result parity and chart. |
| /privacy-policy | app/privacy-policy/page.js | Static candidate | Static HTML, metadata and sitemap inclusion decision. |
| /terms | app/terms/page.js | Static candidate | Static HTML, metadata and sitemap inclusion decision. |

## Removed route

- Removed: app/salary/[level]/page.js.
- Why: the user confirmed the route was never implemented and is not in use. Repository-wide search found no production app links, imports, redirects, sitemap entries, schema or tests referencing /salary/ or this route. Its only application import was the shared components/calculator/SalaryCalculator.js, which remains in use and was not removed.
- No replacement route or redirect was added.

## Route-level migration checks

For every route: compare title, description and canonical against current Vercel HTML; inspect robots meta and X-Robots-Tag; compare source HTML for page body and structured data; verify all internal links; check CSS, JS and image requests; use mobile viewport; inspect console and network errors. Run calculator parity checks on all calculator routes, FAQ interactions on LTC routes, planner actions on /ltc-planner, and article navigation on all article routes. Confirm all routes exist as HTML files in out and missing routes return a real 404.

## Special URLs and edge behavior

| URL/behavior | Expected |
|---|---|
| /sitemap.xml | Valid XML with only real, intentionally canonical route URLs; current sitemap requires review. |
| /robots.txt | Allows crawling and references canonical sitemap URL. |
| /logo.png | Static 200 and correctly rendered by header without Next image optimizer. |
| /favicon.ico, /favicon-16x16.png, /favicon-32x32.png | Static 200. |
| /apple-touch-icon.png | Static 200. |
| /pdf/7cpc-pay-matrix.pdf | Static 200; validate browser display/download and PDF content. |
| /8th-cpc-arrear | Permanent 301 to /8th-cpc-arrear-calculator. |
| /arrear-calculator | Permanent 301 to /8th-cpc-arrear-calculator. |
| www.8cpccalculator.com | HTTPS apex redirect preserving request path and query. |
| All representative HTML/static responses | Intended X-Robots-Tag: index, follow where applicable. |
