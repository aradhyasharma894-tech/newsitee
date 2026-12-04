# Road2Resell — Milestone 12: Tablet page redesign

## Updated route
- `/tablets` — rebuilt as a full premium category page to match the newer category experiences.

## Included
- Road2Resell Product Lab 3D tablet illustration/video-discovery panel (shared component already present in the project).
- Animated editorial hero with CSS tablet and stylus illustration.
- Brand filters for Apple, Samsung, Microsoft and other tablets.
- Twelve selectable model/family cards using existing local image assets.
- Selected model passed into the existing `QuoteFormSection`.
- Process, device-preparation guidance and expandable FAQs.
- SEO title, description, canonical and Open Graph metadata.

## Notes
- The 3D product sculpture is procedural and illustrative, not an exact manufacturer CAD model.
- The video panel opens a YouTube search for manufacturer product films; it does not claim a particular video is officially verified.
- Existing route and quote-form implementation are retained.

## Run locally
```bash
npm ci
npm run dev
```
Open `http://localhost:5173/tablets`.

Run `npm run build` before deployment. This milestone was not deployed live.
