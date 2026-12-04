# Road2Resell — Milestone 15: Phone + Laptop Responsive Experience

This update improves the shared responsive foundation and the interactive 3D viewers across the site.

## Changes
- Category 3D studios and the phone/laptop 3D viewer use smaller canvas heights on phones and progressively larger sizes on tablets and desktops.
- Mobile 3D rendering uses a lower pixel-ratio cap, disables expensive antialiasing, and requests a low-power GPU path.
- Mobile animation is capped to roughly 30 FPS; rendering pauses while the viewer is outside the viewport.
- Idle rotation respects `prefers-reduced-motion`; direct drag interaction remains available.
- Camera field-of-view and distance are adjusted for narrow screens to reduce product cropping.
- 3D canvases retain vertical page scrolling while allowing horizontal drag interaction.
- Responsive global safeguards reduce accidental horizontal overflow and constrain media to the viewport.
- Product studio headings, spacing, cards and video panels use tighter mobile dimensions.

## Files updated
- `src/components/experience/ProductExperience3D.tsx`
- `src/components/experience/CategoryProductStudio.tsx`
- `src/components/Iphone3DViewer.tsx`
- `src/index.css`

## Run and verify
```bash
npm ci
npm run build
npm run dev
```

Test at minimum at 360px, 390px, 430px, 768px, 1024px and a wide desktop viewport. Check page scrolling over the 3D canvas, drag rotation, quote forms, menus and video embeds.

## Verification status
The source changes and responsive breakpoints were inspected. `npm ci` timed out in this environment, so a production build and real-device/browser test could not be completed here. No deployment was made. The 3D geometry remains illustrative procedural geometry, not manufacturer CAD.
