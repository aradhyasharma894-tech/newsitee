# Milestone 11 — 3D + video discovery across all device categories

This milestone adds a shared interactive product studio to the remaining category pages:

- `/tablets` — tablet illustration
- `/gaming-consoles` — console/controller illustration
- `/cameras` — camera illustration
- `/drones` — quadcopter illustration
- `/smart-watches` — smartwatch illustration
- `/headphones` — over-ear headphone illustration
- `/other-devices` — general electronics illustration

The existing `/phones` and `/laptops` pages already use the shared Three.js product experience and manufacturer video embeds. The homepage already has its cinematic brand-film section.

## 3D details

The new shared `CategoryProductStudio` component uses Three.js loaded from `esm.sh` at runtime. Models are procedural, interactive, and rotate by drag/touch. They are illustrative product sculptures, not exact manufacturer CAD models. WebGL and an internet connection are required. Reduced-motion is respected by avoiding scroll-driven motion; the models have a subtle idle rotation.

## Video details

The new category pages include a manufacturer-video discovery panel that opens a YouTube search for the relevant official brand/product films. It does not falsely label arbitrary third-party videos as official embeds. Existing verified video embeds on Phones, Laptops and SmartWatches remain in place. The homepage brand video remains unchanged.

## Run

```bash
npm ci
npm run dev
npm run build
```

Check the category routes listed above. No live deployment is performed by this milestone.
