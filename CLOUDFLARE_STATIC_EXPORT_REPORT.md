# Cloudflare Static Export Report

## Outcome

Static export builds successfully on the current branch, migration/cloudflare-static-export, using Next.js 16.1.6. No production deploy, Cloudflare connection, DNS change, Vercel change, push, merge, or commit was performed.

The generated export is in out/. The Next build reports 35 prerendered static pages. The output contains HTML for all 31 App Router page routes in the route inventory, plus 404.html and Next's internal not-found HTML, and generated sitemap/robots files. There are no dynamic routes in the build manifest.

## Files changed and reasons

- next.config.mjs — enables output: 'export' and images.unoptimized. Removed Next.js redirects() and headers() because they are not applied in static export.
- app/robots.js — marks the metadata route force-static, preserving its existing crawl rules and sitemap URL.
- app/sitemap.js — marks the metadata route force-static. Removed two sitemap entries whose emitted HTML canonicals point elsewhere; left all canonical metadata untouched.
- public/_redirects — carries the existing arrear redirects and the SEO 301. Both slash and no-slash forms are listed.
- public/_headers — preserves X-Robots-Tag: index, follow for static responses.
- CLOUDFLARE_STATIC_EXPORT_REPORT.md — this verification report.

The existing SEO correction commit 317eae3 is an ancestor of this branch and remains intact. The canonical changes in that commit were verified against generated HTML. No package.json or package-lock.json changes were made by npm ci.

## Build and test results

- npm ci — passed after the first sandbox attempt failed with registry DNS ENOTFOUND. The network-enabled retry installed 403 packages. npm reported 24 dependency audit findings (1 low, 10 moderate, 11 high, 2 critical); no dependency changes or audit fixes were made.
- npm run build — passed. Next generated 35 static pages into out/.
- node --test tests/*.test.mjs — passed: 9 tests, 0 failures. Node printed existing MODULE_TYPELESS_PACKAGE_JSON warnings for ES-module utility files.
- git diff --check — passed.

The first export build exposed static metadata routes that needed an explicit force-static declaration. Adding that declaration to app/sitemap.js and app/robots.js allowed the build to complete without changing their response contents.

## Route-by-route output verification

Each inventoried app page path below has a corresponding static HTML file. A missing-route check across this inventory returned 0 missing files. The old blog questions-analysis path is generated as a file because its route source remains present, but Cloudflare Pages redirect rules run even when an asset matches the source path, so visitors are redirected instead of served a second copy.

| Route | Output file | Result |
|---|---|---|
| / | out/index.html | Present |
| /7th-cpc-calculator | out/7th-cpc-calculator.html | Present |
| /7th-cpc-pay-matrix | out/7th-cpc-pay-matrix.html | Present |
| /7th-cpc-pension-calculator | out/7th-cpc-pension-calculator.html | Present |
| /8th-cpc/insights | out/8th-cpc/insights.html | Present |
| /8th-cpc/insights/8th-cpc-differentiated-pay-structure | out/8th-cpc/insights/8th-cpc-differentiated-pay-structure.html | Present |
| /8th-cpc/insights/8th-cpc-questions-analysis | out/8th-cpc/insights/8th-cpc-questions-analysis.html | Present |
| /8th-cpc/insights/factors-affecting-8th-pay-commission | out/8th-cpc/insights/factors-affecting-8th-pay-commission.html | Present |
| /8th-cpc/insights/history-of-pay-commission-india | out/8th-cpc/insights/history-of-pay-commission-india.html | Present |
| /8th-cpc/insights/jpmorgan-8th-cpc-report-fitment-factor-arrears | out/8th-cpc/insights/jpmorgan-8th-cpc-report-fitment-factor-arrears.html | Present |
| /8th-cpc/insights/most-probable-fitment-factor-8th-cpc | out/8th-cpc/insights/most-probable-fitment-factor-8th-cpc.html | Present |
| /8th-cpc/insights/nc-jcm-3-833-fitment-factor-calculation | out/8th-cpc/insights/nc-jcm-3-833-fitment-factor-calculation.html | Present |
| /8th-cpc/insights/when-will-8th-pay-commission-be-implemented | out/8th-cpc/insights/when-will-8th-pay-commission-be-implemented.html | Present |
| /8th-cpc-arrear-calculator | out/8th-cpc-arrear-calculator.html | Present |
| /8th-cpc-lok-sabha-questions-answers | out/8th-cpc-lok-sabha-questions-answers.html | Present |
| /8th-cpc-pay-matrix | out/8th-cpc-pay-matrix.html | Present |
| /8th-cpc-pension-arrear | out/8th-cpc-pension-arrear.html | Present |
| /8th-cpc-pension-calculator | out/8th-cpc-pension-calculator.html | Present |
| /8th-cpc-state-wise-consultations | out/8th-cpc-state-wise-consultations.html | Present |
| /8th-cpc-transport-allowance-calculator | out/8th-cpc-transport-allowance-calculator.html | Present |
| /blog/8th-cpc-questions-analysis | out/blog/8th-cpc-questions-analysis.html | Present; 301 redirect takes precedence |
| /contact | out/contact.html | Present |
| /latest-8cpc-page | out/latest-8cpc-page.html | Present |
| /ltc-air-travel-rules | out/ltc-air-travel-rules.html | Present |
| /ltc-entitlement | out/ltc-entitlement.html | Present |
| /ltc-faq | out/ltc-faq.html | Present |
| /ltc-planner | out/ltc-planner.html | Present |
| /ltc-rules-central-government | out/ltc-rules-central-government.html | Present |
| /pay-fixation-calculator | out/pay-fixation-calculator.html | Present |
| /privacy-policy | out/privacy-policy.html | Present |
| /terms | out/terms.html | Present |

The deleted /salary/[level] route was not reintroduced. The .next routes manifest has zero dynamic routes. No SPA fallback was added. out/404.html exists.

## Redirects and response headers

out/_redirects is present with:

- /8th-cpc-arrear and /8th-cpc-arrear/ → /8th-cpc-arrear-calculator, status 308.
- /arrear-calculator and /arrear-calculator/ → /8th-cpc-arrear-calculator, status 308.
- /blog/8th-cpc-questions-analysis and its trailing-slash form → /8th-cpc/insights/8th-cpc-questions-analysis, status 301.

The two existing Next redirects use permanent: true, which Next's generated routes manifest resolves to 308. Their Cloudflare rules preserve that observed status. The SEO correction uses explicit statusCode: 301 and remains 301.

out/_headers is present and sets X-Robots-Tag: index, follow on /*. The Cloudflare Pages documentation says redirect rules apply even when a matching asset exists and supports 301 and 308 codes: [Pages redirects](https://developers.cloudflare.com/pages/configuration/redirects/). The header file is documented at [Pages custom headers](https://developers.cloudflare.com/pages/how-to/add-custom-http-headers/).

## Canonical and sitemap verification

Generated HTML was inspected for the four corrected insight pages:

- /8th-cpc/insights/factors-affecting-8th-pay-commission — self-canonical.
- /8th-cpc/insights/history-of-pay-commission-india — self-canonical.
- /8th-cpc/insights/most-probable-fitment-factor-8th-cpc — self-canonical.
- /8th-cpc/insights/8th-cpc-questions-analysis — self-canonical.

No existing page canonical was changed in this task. The generated sitemap has 25 entries; every included entry maps to an existing HTML route whose rendered canonical matches that URL. It includes the four preferred insight URLs, excludes the redirected blog URL, and excludes the misspelled entitlement path.

Two existing route canonical inconsistencies were found and left untouched per the instruction to preserve canonical metadata:

- /8th-cpc-pension-arrear renders canonical https://8cpccalculator.com/8th-cpc-pension-arrear-calculator, which is not an existing route. Its noncanonical /8th-cpc-pension-arrear URL was omitted from the sitemap.
- /8th-cpc/insights inherits the root canonical https://8cpccalculator.com. Its noncanonical /8th-cpc/insights URL was omitted from the sitemap.

Those pages still have static HTML and remain in the route inventory. Correcting either page canonical would be a separate SEO decision. Other existing sitemap omissions were not expanded or changed.

## Public asset verification

All files under public/ were copied to out/, including:

- logo.png
- favicon.ico, favicon-16x16.png, favicon-32x32.png
- apple-touch-icon.png
- file.svg, globe.svg, next.svg, vercel.svg, window.svg
- pdf/7cpc-pay-matrix.pdf
- _redirects and _headers

The generated homepage references /logo.png directly; it does not reference /_next/image. No visual dimensions or image styling were changed.

## Remaining Cloudflare configuration

- Set Pages build command to npm run build and output directory to out.
- Attach the apex and www custom domains and confirm HTTPS.
- Add Cloudflare Redirect Rules/Bulk Redirects for www.8cpccalculator.com → https://8cpccalculator.com and apex HTTP → apex HTTPS, preserving the path and query string. Pages _redirects does not support domain-level redirects. Use status 308 to match the current Next permanent redirect behavior. Do not add an SPA fallback.
- Confirm X-Robots-Tag on representative HTML and static asset responses in a Pages preview; _headers is not executed by the local Next server.

No static-export compatibility blocker remains from repository inspection and the successful build. Production/preview HTTP behavior, DNS, and mobile browser interaction were not tested because no deployment or Cloudflare connection was authorized.
