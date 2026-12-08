# Road2Resell /phones page replacement

This update replaces the actual `/phones` route (`src/pages/Phones.tsx`). It is not a separate `/device/iphone` page.

## Run locally

1. Open this project folder in VS Code.
2. Restore your private environment values locally if your project uses any. Do not commit `.env`.
3. Run `npm ci`.
4. Run `npm run dev`.
5. Open the `/phones` route shown by Vite, usually `http://localhost:5173/phones`.

## What changed on `/phones`

- New oversized editorial hero and phone-focused imagery.
- Brand selector for iPhone, Samsung Galaxy, Google Pixel and Motorola.
- Clickable model buttons; choosing a model scrolls to the quote form and pre-fills the product field through the existing `QuoteFormSection` component.
- New dark-green editorial feature section, four-step process, value-factor section and accordion FAQs.
- Retains the existing Header, Footer, Formspree-backed QuoteFormSection, canonical URL and page-level metadata.

The page uses the existing local image assets in `public/images`. It does not claim to include a photorealistic 3D phone model or cinematic video. That should be a separate, properly asset-backed milestone.
