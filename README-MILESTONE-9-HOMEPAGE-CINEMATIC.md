# Road2Resell — Milestone 9: Cinematic Homepage

This milestone upgrades the existing homepage (`src/pages/Index.tsx`) while preserving the current React/Vite app structure, routes, quote form, shop links, and existing category destinations.

## Homepage changes

- Animated hero ambience: soft radial light, rotating orbit outlines, floating information cards, and a subtle entrance for the hero copy.
- Scroll-reveal transitions for sections already marked with `rr-reveal`.
- Gentle category-card hover lift and image zoom.
- A new dark editorial brand-film section between the feature story and process steps.
- The film uses Road2Resell's own YouTube video, `JPQ2tL2R3GU`, and only loads the YouTube privacy-enhanced iframe after the visitor presses Play.
- Responsive layout and reduced-motion support.

## Video behavior

The preview uses YouTube's thumbnail endpoint. Clicking Play loads the video from `youtube-nocookie.com`. The video is hosted by the Road2Resell YouTube channel; it is not bundled in this ZIP.

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:5173/`.

## Verification status

Source-level changes were made to the existing homepage and global app stylesheet. A production build and live browser test were not run in this environment because dependencies are not installed here. Please run `npm run build` locally before deployment. No live deployment was made.
