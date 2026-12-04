# Road2Resell — Milestone 7: Drones

## Updated page
- Rebuilt the existing `/drones` route in the Road2Resell editorial visual style.
- Added selectable model cards and brand filters for DJI, Autel, HoverAir and Potensic.
- Added accessories, selling process, preparation guidance and FAQ sections.
- Selecting a model scrolls to the existing quote form and passes the selected model through `selectedConsole`.
- Preserved the existing Header, Footer, SEO metadata conventions and quote form component.

## Image assets
The page uses only these existing local assets: `/images/drones.jpg`, `/images/dji.jpg`, `/images/dji2.jpg`. No new image assets were generated or downloaded.

## Local run
```bash
npm ci
npm run dev
```
Open `http://localhost:5173/drones`.

## Verification note
Source-level route, asset and quote-form integration were inspected. A production build and browser interaction test were not run in the authoring environment.
