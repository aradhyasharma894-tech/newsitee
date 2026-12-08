# Road2Resell Milestone 34 — Restore Approved Homepage Hero

This milestone restores the approved two-column homepage hero composition shown in the supplied reference screenshot.

## Homepage hero
- Desktop: headline, explanatory paragraph, cash offer CTA, call CTA, device-navigation link and trust indicators on the left; the existing $300 vs $450 comparison artwork on the right.
- The headline and paragraph use the approved sell-electronics-for-cash Toronto/GTA messaging.
- Mobile: content stacks vertically with the offer artwork directly below the hero copy, keeping all CTAs accessible.
- The existing device categories, early quote form, handover animation and supporting homepage content remain in place and in their established order.

## Files changed
- `src/pages/Index.tsx`
- `src/index.css`

## Verification
- ZIP integrity checked after packaging.
- A Vite production build was not run in this environment because `node_modules` is not installed here. Run `npm ci` and `npm run build` locally to verify the production build.
