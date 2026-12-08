# Road2Resell — Milestone 13: Individual Product Detail Pages

## What changed

- Added a reusable model-level product detail experience at `/product/:category/:slug`.
- Every selectable model on the Phones, Laptops, Tablets, Gaming Consoles, Cameras, Drones, Smartwatches and Headphones pages now opens its own model-specific URL.
- The exact model name is preserved in the page title and quote selection through the URL query string.
- Category-specific product imagery, review points, preparation guidance, accessories, condition selection and FAQ content are shown.
- The quote form remains the existing `QuoteFormSection`; the selected model, condition, optional configuration and included accessories are passed into its product field.
- Added canonical and Open Graph metadata for each product URL.
- Existing category pages and routes remain in place.

## URL examples

- `/product/phones/iphone-17-pro?name=iPhone%2017%20Pro`
- `/product/laptops/macbook-air-m4?name=MacBook%20Air%2015-inch%20(M4)`
- `/product/tablets/ipad-pro-m4?name=iPad%20Pro%20(M4)`
- `/product/gaming/playstation-5-disc-edition?name=PlayStation%205%20Disc%20Edition`
- `/product/cameras/sony-a7-iv?name=Sony%20A7%20IV`
- `/product/drones/dji-mini-4-pro?name=DJI%20Mini%204%20Pro`
- `/product/watches/apple-watch-ultra-3?name=Apple%20Watch%20Ultra%203`
- `/product/audio/airpods-pro-2?name=AirPods%20Pro%202`

## Scope and honest limitations

These are individual, dynamically rendered model pages using a shared category-aware template—not 100+ separately hand-coded layouts. The current hero uses category-level imagery, not a verified exact photograph for every model. Video links open YouTube search results and are not presented as official manufacturer films. No model-specific specifications, resale prices or warranties are invented. Product-specific imagery, verified specifications, licensed/official video assets and pricing can be added in a later content pass.

## Run locally

```bash
npm ci
npm run dev
```

Then select any model from its category page. Before deployment, run:

```bash
npm run build
```

The Other Devices page also links its Speakers, Microphones and Other Electronics groups to individual detail URLs under `/product/other/...`.
