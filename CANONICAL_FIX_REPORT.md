# Canonical Fix Report

## Original issues

- The standalone pension arrears page at /8th-cpc-pension-arrear declared the nonexistent /8th-cpc-pension-arrear-calculator URL as its canonical.
- The /8th-cpc/insights landing page is a client component, so it cannot export page metadata. It inherited the root layout's homepage canonical.

## Corrections

- Changed the pension arrears page canonical to https://8cpccalculator.com/8th-cpc-pension-arrear.
- Added a server layout for the insights route that supplies only the canonical https://8cpccalculator.com/8th-cpc/insights. Existing root title, description, Open Graph, Twitter and robots metadata remain inherited.
- Included both URLs exactly once in app/sitemap.js.
- No page content, title, description, schema, calculator code, redirects, or other canonical URLs were changed.

## Verification

- npm run build: passed.
- Generated out/8th-cpc-pension-arrear.html contains the expected self-canonical.
- Generated out/8th-cpc/insights.html contains the expected self-canonical.
- Generated out/sitemap.xml contains each URL exactly once.
- node --test tests/*.test.mjs: passed, 9 tests, 0 failures.
- git diff --check: passed.

The existing static-export changes and earlier SEO correction commit 317eae3 remain in place. No commit, push, deployment, DNS, or Vercel changes were made.
