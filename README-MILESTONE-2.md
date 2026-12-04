# Road2Resell — Milestone 2: iPhone flagship experience

This milestone adds the first dedicated flagship product experience at `/device/iphone`.

## What's included
- Dedicated iPhone landing page with its own responsive visual system.
- Interactive Three.js model generated from browser-side 3D geometry (metal frame, front glass, rear panel, camera island and lenses).
- Drag-to-rotate interaction and slow idle rotation; page scroll influences the model's orientation.
- Natural, black and desert finish selectors.
- iPhone model selector with 19 clickable model choices across recent and earlier generations.
- Selected model is passed into the existing `QuoteFormSection` so the quote form is prefilled.
- Product gallery, condition guide, process section, FAQ accordion and SEO metadata.
- Link from the existing Phones page to the flagship iPhone experience.

## Run locally
Use Node.js 20 or newer:

```bash
npm ci
npm run dev
```

Open `http://localhost:5173/device/iphone`.

The interactive 3D viewer loads Three.js at runtime from `https://esm.sh/three@0.180.0`, so the browser needs an internet connection for the 3D canvas. If the CDN/WebGL is unavailable, the page still displays its product photography and the viewer reports that the interactive preview could not load.

## Verification status
- TypeScript application check passed: `tsc --noEmit -p tsconfig.app.json`.
- A Vite production build and browser screenshot test could not be completed in the authoring environment because the installed Rollup package is missing its Linux optional native binary and package installation timed out. This is an environment dependency issue; run `npm ci` on the development machine before deployment and then `npm run build`.

## Important model note
The interactive object is a custom illustrative 3D concept built from Three.js geometry. It is not an Apple-supplied CAD model and does not claim to reproduce an exact iPhone generation. The product imagery and copy are illustrative; Road2Resell should replace these with licensed product photography and model-specific 3D assets before commercial launch if exact hardware fidelity is required.
