# Launch inputs needed from the site owner

The site builds and deploys without these, but they must be supplied before going live as a commercial/published site.

## 1. Domain and canonical URL

- **Needed:** final production domain, including `https://`.
- **Where it goes:** set `NEXT_PUBLIC_SITE_URL` in Netlify environment variables, or update the fallback in `src/lib/site.ts`.
- **Why:** canonical URLs, sitemap, Open Graph, Twitter cards, and JSON-LD all use this value.

## 2. Imprint / operator details

- **Needed:** legal operator name, postal address, contact email, phone (if required), and any registration/number details required in your jurisdiction.
- **Where it goes:** `src/app/imprint/page.tsx`.
- **Why:** the current page is explicitly a placeholder.

## 3. Newsletter provider

- **Needed:** provider choice (MailerLite, ConvertKit, Beehiiv, custom API, etc.), endpoint URL, expected payload/headers, and double-opt-in flow details.
- **Where it goes:** `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` in `.env`/Netlify.
- **Current behaviour:** without that variable, the form posts to Netlify Forms (`name="newsletter"`). No provider-side automation or checklist delivery exists yet.

## 4. Affiliate tracking links

- **Needed:** approved tracked URLs for each partner you want to promote.
- **Where they go:** `NEXT_PUBLIC_AFF_*` variables listed in `.env.example`, or directly in `src/data/affiliates.ts` if you prefer.
- **Current behaviour:** plain fallback URLs are in place and are not tracked.

## 5. Brand assets

- **Needed:** optional final logo and branded OG image.
- **Where they go:** `public/og-default.png` and `src/app/icon.svg`.
- **Current behaviour:** a generated fallback OG image, a simple SVG favicon (`src/app/icon.svg`), and an apple-touch icon (`src/app/apple-icon.png`) exist.

## 6. Editorial identity / E-E-A-T

- **Needed:** real author/editor name, short bio, qualifications or relevant experience, and a review-contact process.
- **Where it goes:** `src/app/about/page.tsx`, `src/app/editorial-policy/page.tsx`, or a dedicated author page.
- **Why:** immigration-adjacent content benefits from visible human accountability.

## 7. Privacy and compliance stack

- **Needed:** final list of analytics, cookies, newsletter, affiliate trackers, and hosting tools.
- **Where it goes:** `src/app/privacy-policy/page.tsx` and possibly a cookie-consent component.
- **Why:** privacy wording must match the tools actually used.

## 8. Domain DNS / Netlify

- **Needed:** access to DNS for the production domain.
- **Where it goes:** Netlify domain settings for `germanymoveguides`.
- **Why:** auto-deploy from `main` is already connected; custom-domain attachment still requires DNS control.
