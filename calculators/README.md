# ApplyKit — career calculators

292 browser-based calculators + 8 existing writing generators = 300 tools (200 added to the previous release). The existing Next.js export remains intact; `npm run build` appends self-contained static calculator pages to `out/` and extends the existing sitemap. Cloudflare Pages still uses the existing build command and output directory. No additional packages or APIs.

## Validation and release

Use Node 22. Keep `NEXT_PUBLIC_SITE_URL=https://applykit.online`, `NEXT_PUBLIC_ADSENSE_ENABLED=false`, `NEXT_PUBLIC_ENABLE_ADS=false` and `NEXT_PUBLIC_SHOW_AD_PLACEHOLDERS=false`. Do not alter DNS, Google Search Console ownership, or ads.txt. Build in a preview branch, not main.

```sh
npm ci
npm run check
npm test
npm run validate:seo
npm run validate:adsense
```

The 694 native Node tests have passed locally. See the attached QA report for browser results. The full Next.js build and the pre-existing generator regression are **not** certified by this release: npm packages could not be downloaded in the preparation environment. Static verification used actual calculator pages and a fixture representing the existing 28 routes, not real Next export pages. Run `npm run check` against the actual repository before deploying. Optional browser check: `python calculators/browser-check.py out` (requires Playwright and Chromium; inlines assets; no live HTTP or OS clipboard test).

## Adding a calculator later

Add one record in `catalog.mjs`: unique ID, category, both titles, bounded fields, pure formula, distinct explanations, expected example and result unit. Do not use speculative hiring scores, live exchange rates or country-specific payroll rules without validated sources. Monetary amounts are expressed in the same user-selected currency, without conversion. Taxes, severance and statutory benefits are not automatically determined. The builder handles page generation, hreflang, search, sitemap and related links. Review real usefulness before adding pages; do not publish mass-generated thin content.

## Research references

- Google Search Central, helpful people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google Search Central, scaled-content abuse: https://developers.google.com/search/docs/essentials/spam-policies
- Google AdSense, pages ready for AdSense: https://support.google.com/adsense/answer/7299563
- U.S. Bureau of Labor Statistics, wage data during salary negotiations: https://www.bls.gov/oes/earnings.htm
- U.S. Department of Labor, overtime: https://www.dol.gov/agencies/whd/overtime/
- CFPB, assess your spending: https://www.consumerfinance.gov/owning-a-home/prepare/assess-your-spending/

Additional contextual references: BLS labor turnover definitions (https://www.bls.gov/help/def/jt.htm) and CFPB compound interest (https://www.consumerfinance.gov/ask-cfpb/how-does-compound-interest-work-en-1683/). The U.S. sources are contextual references, not automatic international labor-law rules or live data feeds. Google approval is not guaranteed.
