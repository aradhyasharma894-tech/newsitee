# Road2Resell — Milestone 6: Cameras

This milestone replaces the previous basic `/cameras` page with a premium camera and photography gear experience.

## Page
- Route: `/cameras` (existing route retained)
- Hero and brand strip
- Brand filters for Sony, Canon, Nikon, Fujifilm and GoPro
- Selectable camera model cards
- Lens and accessory section
- Selling process, condition guidance and FAQs
- Quote form receives the selected camera/model through the existing `selectedConsole` prop

## Existing integrations
The existing `Header`, `Footer`, `QuoteFormSection`, and Formspree submission flow are retained. No payment, checkout, or backend integrations were changed.

## Local run
```bash
npm ci
npm run dev
```
Then visit `http://localhost:5173/cameras`.

## Verification note
The route, local image asset references and quote-form prop wiring were inspected in source. A production build and browser interaction test were not run in this environment because dependencies were not installed.
