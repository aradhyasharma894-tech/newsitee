# Road2Resell — Milestone 16: SEO, new categories and conversion content

This project is based on the Milestone 15 responsive source.

## Added category routes
- `/camera-lenses`
- `/ai-glasses`
- `/vr-headsets`
- `/speakers`
- `/gaming-pc`

Each new category has a GTA-focused title/description, a specific H1, category-specific model list, product detail links, product lab/video discovery section, device assessment guidance, local service-area copy, FAQs and a quote form. New model links open the shared product detail route under `/product/:category/:slug`.

## SEO/content changes
- Reworked the homepage H1 and intro around “sell electronics in Toronto & the GTA”.
- Added five device categories to the homepage category grid and Accepted Devices page.
- Added a GTA service-area section and detailed homepage FAQs.
- Added category-specific GTA SEO content and FAQ structured data to the existing phones, laptops, tablets, gaming consoles, cameras, drones, smartwatches, headphones and other-electronics pages.
- Updated title tags and meta descriptions for the existing category pages.
- Updated shared product detail titles, H1s and descriptions to include the model and Toronto/GTA intent; added product-specific content and FAQ structured data.
- Updated footer category links and the XML sitemap with the new public routes.
- Removed unsupported guarantees from the active page copy (for example, “always beats store offers”, “top rated”, “best price” and “instant payment”). Copy now explains that offers, pickup and payment are confirmed after review.

## Important business-content checks before publishing
1. Confirm that each named GTA area is actually served before claiming coverage there.
2. Confirm pickup availability, fees and payment method/timing with the actual operating policy.
3. Add verified customer reviews before using “top-rated” or star-rating claims.
4. Add real store/pickup addresses only if Road2Resell operates public-facing locations there.
5. Replace generic category images with accurate device-specific photography where available.

## SEO expectations
These are on-page and technical SEO improvements, not a ranking guarantee. Keyword targeting is based on local transactional search intent and observed Toronto electronics search categories; exact monthly search volumes and keyword difficulty were not available from the research sources used in this pass. Google recommends unique, concise titles, useful people-first copy, crawlable links and a clear sitemap; Google does not use the meta-keywords tag for ranking.

## Verification
- Checked that all five new routes are registered.
- Checked that the new hero image files exist.
- Parsed `public/sitemap.xml` successfully.
- Ran TypeScript parser checks on key changed files; no syntax diagnostics were returned. Full type-check/build was blocked because `npm ci` timed out and Vite was not installed in this environment.
- No live deployment was performed.

## Local run
```bash
npm ci
npm run dev
npm run build
```
