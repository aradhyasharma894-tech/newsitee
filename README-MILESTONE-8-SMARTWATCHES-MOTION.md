# Road2Resell — Milestone 8: Smartwatches + Motion

## Page
- Rebuilt the existing `/smart-watches` route.
- Premium editorial hero with CSS motion: floating product visual, orbiting ring, and soft pulse.
- Reduced-motion preference is respected.
- Brand filters for Apple, Samsung, Google, Fitbit and Garmin.
- Twelve selectable watch families/models.
- Selecting a model scrolls to the existing quote form and pre-fills its product field.
- Added two on-demand YouTube embeds: Apple Watch Series 11 and Samsung Galaxy Watch 8 official videos.
- Kept the existing Header, Footer, SEO metadata and QuoteFormSection/Formspree flow.

## Run
```bash
npm ci
npm run dev
```
Open `http://localhost:5173/smart-watches`.

## Important: separate DeviceDetail.tsx syntax error from the user's pasted Vite log
The source archive used for this milestone does not contain `src/pages/DeviceDetail.tsx`, so that file could not be patched here. In the pasted snippet, the object key `sony-headphones` is unquoted. JavaScript object keys containing a hyphen must be quoted. Change:

```ts
sony-headphones: { ... },
```

to:

```ts
"sony-headphones": { ... },
```

The other hyphenated keys shown in the pasted snippet (`"apple-watch"`, `"samsung-watch"`, `"nintendo-switch"`, and `"gaming-pc"`) are already correctly quoted.

## Verification status
- Confirmed the `/smart-watches` route is already registered in `src/App.tsx`.
- Confirmed the referenced local smartwatch image files exist in `public/images/`.
- Confirmed the selected model is passed to the existing quote form.
- The install attempt timed out and Vite was not installed, so a production build and browser test could not be completed in this environment.
- Video embeds require an internet connection and YouTube availability; they load on demand and are not bundled local video files.
