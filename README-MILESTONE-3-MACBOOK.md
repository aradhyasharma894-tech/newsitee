# Road2Resell — Milestone 3: Laptop / MacBook page

This milestone replaces the existing `/laptops` page rather than adding a disconnected route.

## Implemented
- New editorial layout using the Road2Resell white / deep-green hybrid visual direction.
- Interactive laptop-opening scene built from CSS 3D transforms. The Open / Close control replays the hinge animation.
- Four selectable laptop groups: MacBook Air, MacBook Pro, Windows laptops and Gaming PCs.
- Clickable model options for every group; the chosen model is carried into the existing QuoteFormSection.
- Selectable finish preview, value-proposition sections, evaluation checklist and expandable FAQs.
- Responsive layouts and reduced-motion handling.
- Existing Header, Footer and Formspree QuoteFormSection reused; existing `/laptops` route and canonical URL retained.

## Important visual limitation
The laptop scene is a stylized CSS 3D illustration, not a photorealistic CAD/GLB model or prerecorded CGI film. The finish preview is illustrative, not a claim that a specific MacBook finish is available in every generation.

## Run locally
1. Copy your own `.env` values only if your project requires them. Do not commit or share `.env`.
2. Run `npm ci`.
3. Run `npm run dev` and open `/laptops`.
4. Test model selection, the Open / Close scene control, finish selectors, FAQs and quote form.

## Verification status
- TypeScript/JSX transpilation of `src/pages/Laptops.tsx`: passed with zero transpile diagnostics.
- Full dependency installation: not completed in the build environment (npm registry/cache dependency unavailable).
- Vite production build and browser rendering: not verified here. Run `npm run build` locally before deployment.
