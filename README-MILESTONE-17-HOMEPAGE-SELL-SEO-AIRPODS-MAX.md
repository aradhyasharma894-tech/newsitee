# Milestone 17 — Homepage Sell-Intent SEO + AirPods Max Eligibility

## Homepage conversion and SEO copy
- Reframed the homepage as a buyer / trade-in destination, with a direct H1: “Sell your used electronics for cash in Toronto & the GTA.”
- Updated hero copy and CTAs to invite visitors to sell devices to Road2Resell and request a no-obligation cash offer.
- Added natural local-intent copy for Toronto and GTA locations, device types and crawlable internal links to category pages.
- Rewrote section headings and local FAQs around selling used electronics, getting a quote, pickup availability and payment after agreement.
- Updated homepage title, description and Open Graph copy.
- Avoided unsupported “#1”, “top-rated” and “always beats every store” claims. These require independent evidence and should not be published as facts without it.

## Headphones eligibility
- Apple category now lists AirPods Max only.
- Removed standard AirPods, AirPods Pro and other in-ear AirPods from the selectable model list.
- Clarified on the page, FAQ and local SEO copy that standard AirPods and AirPods Pro are not accepted.
- Sony, Bose and Sennheiser remain listed as selected over-ear models subject to review.
- Updated category/product-detail copy and redirected old unsupported AirPods product URLs back to `/headphones`.
- Replaced the old charging-case illustration with a CSS over-ear headphone illustration.

## Verification
- TypeScript transpile syntax checks passed for `Index.tsx`, `Headphones.tsx` and `ProductDetail.tsx`.
- Full `npm run build` was not completed: the local install is incomplete (`vite` executable unavailable), and `npm ci` timed out.
- No live deployment was made.

## Run locally
```bash
npm ci
npm run dev
npm run build
```

## SEO note
These changes improve search intent alignment, titles, descriptions, visible content and internal linking. They cannot guarantee a first-place Google ranking. Google prioritises helpful, trustworthy content and does not use the HTML `meta keywords` tag as a ranking shortcut. Measure results through Search Console after publishing and indexing.
