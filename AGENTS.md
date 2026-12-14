# AGENTS.md – Germany Move Guides

## Project overview
**Germany Move Guides** is a content-heavy, SEO-optimized affiliate website that helps **non-EU nationals** move to Germany through four routes:
1. University studies / student visa
2. Ausbildung (vocational training)
3. Au pair
4. Language course visa / intensive German courses

**Primary language:** English (first).  
**Primary audience:** Non-EU applicants (future: country-specific versions such as India, Sri Lanka, Nigeria, etc.).  
**Business model:** Affiliate commissions + lead magnets (email list) + future display/partner deals.

## Tech stack (chosen for 2026)
- **Next.js (App Router) + TypeScript** – production-ready, excellent SEO control (metadata API, sitemaps, robots), fast server rendering, easy to scale into dynamic tools later.
- **Tailwind CSS + @tailwindcss/typography** – fast, consistent UI; typography plugin for MDX articles.
- **MDX content in `/content/guides`** with `gray-matter` + `next-mdx-remote` – content-as-files (git-versioned), easy to write, supports React components (affiliate boxes, callouts) inside articles.
- **Static generation (SSG)** for guides/routes – best for speed, Core Web Vitals, and low hosting cost.

**Why this stack:** Content-heavy affiliate SEO needs fast pages, clean metadata/schema, and simple publishing. Next.js App Router gives first-class SEO primitives and scales from a static blog to a full product (country portals, checklists, tools) without a rebuild. MDX keeps content editable and reviewable in git.

## Project structure
```
src/
  app/                 # Next.js App Router pages
    guides/[slug]/     # MDX guide pages
    routes/[slug]/     # The 4 pillar route pages
    about|contact|disclaimer|privacy-policy|imprint/
    sitemap.ts, robots.ts
  components/          # UI components (Header, Footer, AffiliateBox, NewsletterForm, Breadcrumbs)
  data/                # Structured data (routes.ts, affiliates.ts)
  lib/                 # Helpers (site.ts config, guides.ts MDX loader)
content/
  guides/              # MDX articles with frontmatter
public/
```

## Content guidelines (E-E-A-T first)
- **Accuracy over speed.** Immigration info can harm users if wrong. Always include a "last reviewed" date and link to official sources.
- **Official sources to cite:** German Federal Foreign Office (auswaertiges-amt.de), Make it in Germany (make-it-in-germany.com), digital.diplo.de, anabin.kmk.org, local embassy pages.
- **Never guarantee outcomes.** No "guaranteed visa", no legal advice. Use clear disclaimers.
- **Be specific and practical:** checklists, costs, timelines, document names, German-language terms (e.g., Sperrkonto, Anmeldung, Verpflichtungserklärung).
- **Update cadence:** Review key visa/requirement pages at least quarterly or when rules change.
- **Tone of voice:** Friendly, clear, trustworthy, and practical. Write like a knowledgeable guide, not a lawyer and not a hype marketer. Short paragraphs, concrete steps.

## Monetization plan
- **Affiliate (primary):** language courses (Lingoda, Preply), blocked account providers (Expatrio, Fintiba), health insurance (DR-WALTER, Feather), visa services, housing, travel.
- **Lead magnet:** free "Move to Germany checklist" via email capture (connect NewsletterForm to ConvertKit/MailerLite/Beehiiv before launch).
- **Future:** comparison tables, country-specific landing pages, digital checklists/templates, display ads only when traffic justifies.
- **Rules:** Always disclose affiliate links (on-page + dedicated disclaimer). Recommend based on relevance. Mark affiliate links `rel="nofollow sponsored noopener"`.

## SEO foundations (implemented)
- Per-page metadata via Next.js Metadata API (title template, description, canonical, OG/Twitter)
- `sitemap.ts` and `robots.ts`
- JSON-LD: WebSite + Organization (global), Article + FAQPage + HowTo + BreadcrumbList (guide pages)
- Semantic headings, internal linking (routes <-> guides), clean URLs
- Mobile-first, accessible components (labels, focus styles, skip link, semantic nav)

## When adding a new guide
1. Create `content/guides/<slug>.mdx` with full frontmatter (title, description, slug, route, dates, author, readingTime, keywords, faq).
2. Include: quick answer/summary, requirements, step-by-step, costs, common mistakes, official sources, FAQ, disclaimer.
3. Add `<AffiliateBox category="..." />` where genuinely helpful (not stuffed).
4. Verify facts against official sources and set `lastReviewed`.
5. Run `npm run build` to confirm the page generates.

## Commands
- `npm run dev` – local dev server
- `npm run build` – production build (verifies SSG)
- `npm run start` – serve production build
- `npm run lint` – ESLint

## Important before launch
- Replace `https://germanymoveguides.com` in `src/lib/site.ts` (and/or set `NEXT_PUBLIC_SITE_URL`).
- Fill in real Imprint details (`src/app/imprint/page.tsx`).
- Connect the newsletter form to a real email provider.
- Add real affiliate tracking URLs/IDs.
- Have privacy/cookie compliance reviewed for your jurisdiction and toolset.
- Add an OG image (`/public/og-default.png`) and favicon set.
