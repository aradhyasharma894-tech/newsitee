# Road2Resell Milestone 31

## Changes
- Added the animated customer handover scene to the homepage immediately before the homepage footer. The shared footer continues to show it on other pages.
- Replaced the homepage Smartphones category image with the newly supplied Samsung/Google phone image (`public/images/smartphones-homepage.webp`).
- Replaced the Nikon D850 card image with the newly supplied camera image (`public/images/nikon-d850.jpg`).
- Replaced the raw shop configuration error panel with a customer-friendly stock enquiry panel and WhatsApp contact action.
- Added `.env.example` documenting the required Supabase public project URL and anon key.

## Important: Shop connection
The supplied Milestone 30 source does not contain `.env` / `.env.local` values for `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. The Shop page fetches inventory from the Supabase `store_products` table and checkout uses the `create-checkout-session-live` Edge Function. The source changes cannot connect a live catalogue without the correct Supabase project URL, anon key, table access policies, and deployed checkout function. Set the two Vite variables in local `.env.local` and in Vercel Project Settings → Environment Variables, then redeploy. Never commit private service-role keys to frontend code.

## Verification
ZIP integrity checked. A production build/browser test was not run in this environment.
