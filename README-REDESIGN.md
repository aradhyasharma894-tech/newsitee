# Road2Resell — Hybrid Homepage Milestone

This milestone rebuilds the homepage visual experience using the original React + Vite + TypeScript project.

## Design direction
- 80% clean, white, editorial product presentation.
- 20% deep-green cinematic storytelling sections.
- Existing Road2Resell green retained as the primary accent.
- Responsive navigation, category discovery cards, process section, value proposition, quote section and footer.

## Preserved existing integrations
- Existing route map in `src/App.tsx` remains unchanged.
- Existing `QuoteFormSection` is reused, including its Formspree submission flow and success/error states.
- Existing category routes, Shop and Order Confirmation routes remain in place.
- Existing public product images and logo assets are retained.

## Run locally
1. Install Node.js 20 or newer.
2. Copy `.env.example` to `.env` and fill in the project's existing public configuration values.
3. Run `npm ci`.
4. Run `npm run dev`.
5. Run `npm run build` before deployment.

## Important verification note
The source changes were made, but a production build could not be completed in the preparation environment because package installation could not reach the npm registry and the local npm cache did not contain all dependencies. Run the commands above locally and resolve any dependency/build errors before deploying.

Never commit `.env`. Only use the public Supabase anon key in browser code; never expose a Supabase service-role key or Stripe secret key in Vite variables.
