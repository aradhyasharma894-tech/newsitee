# Road2Resell — Milestone 4: Audio & AirPods page

This milestone replaces the existing `/headphones` page (not a new disconnected route).

## Included
- New white / deep-green editorial page layout.
- Animated CSS illustration of an AirPods-inspired case opening and earbuds rising; this is an illustration, not a photorealistic 3D model or product video.
- Brand filters for Apple, Sony, Bose and Sennheiser.
- Clickable model cards; selection scrolls to the quote form and pre-fills the existing QuoteFormSection product field.
- Condition guidance, selling steps and expandable FAQs.
- Existing Header, Footer and Formspree-backed QuoteFormSection retained.

## Run
```bash
npm ci
npm run dev
```
Open `http://localhost:5173/headphones`.

## Verification note
Dependencies were not installed in the build environment, so a production build and browser-render test have not been certified. Run `npm run build` locally before deployment.
