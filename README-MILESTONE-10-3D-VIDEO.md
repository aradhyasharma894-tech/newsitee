# Road2Resell — Milestone 10: Interactive 3D + Product Films

This milestone adds a reusable interactive product viewer and official product-film embeds to the existing phone and laptop pages.

## Updated routes
- `/phones`
- `/laptops`

## Interactive product experience
- Procedural Three.js smartphone and laptop models rendered in WebGL.
- Pointer/touch drag rotates the model; gentle idle rotation continues when not interacting.
- Responsive canvas sizing and device-pixel-ratio cap for performance.
- The models are original illustrative geometry, not manufacturer CAD files or exact-to-scale replicas.
- Three.js is loaded at runtime from `esm.sh` (external network access is required for the 3D viewer). If the CDN cannot load, the viewer displays a fallback message and the rest of the page remains usable.

## Videos
- Phones: official Apple `Introducing iPhone 17 Pro` video (`_-AS5DtDeqs`).
- Laptops: official Apple `The new 14-inch MacBook Pro` video (`xWfNhWn88Bc`).
- Videos are embedded with YouTube's privacy-enhanced host and lazy loading. Playback availability and regional restrictions are controlled by YouTube.

## Existing functionality
The existing brand/model selectors, quote form, navigation, footer, SEO metadata and integrations have been left in place. No live deployment was performed.

## Run and verify
```bash
npm ci
npm run dev
npm run build
```
Then test `/phones` and `/laptops`, rotate each model with mouse/touch, and play both embedded videos.

## Verification status
Source edits and ZIP packaging were completed in this environment. A production build and browser-level WebGL/video playback test were not run here because project dependencies are not installed in this environment. The Three.js CDN also requires an internet connection in the user's browser.
