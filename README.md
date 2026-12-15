# Move to Germany Guides

SEO-optimized affiliate website helping non-EU nationals move to Germany via:

- **University studies / student visa**
- **Ausbildung (vocational training)**
- **Au pair**
- **Language course visa / intensive German**

Built with **Next.js (App Router) + TypeScript + Tailwind CSS + MDX** for fast, content-heavy SEO pages and clean monetization.

## Tech stack

| Layer | Choice | Version / notes |
|---|---|---|
| Framework | Next.js (App Router) | 16.5.1 |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS v4 | 4.3.3, `@tailwindcss/typography` for article prose |
| MDX content | `next-mdx-remote` (RSC) + `gray-matter` | MDX files in `content/guides/` |
| Build tooling | Turbopack (`@tailwindcss/turbopack`) | Next.js 16 default |
| Static generation | SSG for home, routes, guides, legal pages | Best for SEO/Core Web Vitals |

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Commands

- `npm run dev` – start dev server
- `npm run build` – production build (verifies SSG)
- `npm run start` – run production build
- `npm run lint` – lint

## Project structure

```
.
├── AGENTS.md                 # Working rules for this repo (conventions, validation, launch checklist)
├── README.md
├── content/
│   └── guides/               # MDX articles (frontmatter + body)
│       ├── ausbildung-visa-requirements-2026.mdx
│       ├── au-pair-visa-requirements-2026.mdx
│       ├── blocked-account-germany.mdx
│       ├── best-german-language-courses-online.mdx
│       ├── expatrio-vs-fintiba-vs-coracle.mdx
│       ├── find-ausbaltung-in-germany-from-abroad.mdx
│       ├── germany-student-visa-requirements.mdx
│       ├── german-language-course-visa-requirements.mdx
│       ├── health-insurance-for-german-visa.mdx
│       └── study-in-germany-without-ielts.mdx
├── docs/
│   ├── CONTENT_STRATEGY.md    # Keyword map, pillar pages, article roadmap
│   └── LAUNCH_INPUTS.md       # Owner inputs needed before launch
├── public/
│   └── og-default.png        # Fallback social-preview image
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout (fonts, globals, skip link, Header/Footer)
│   │   ├── page.tsx          # Home page
│   │   ├── globals.css       # Tailwind v4 entry + typography plugin setup
│   │   ├── robots.ts         # robots.txt generation
│   │   ├── sitemap.ts        # sitemap.xml generation (auto-includes guides)
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── disclaimer/page.tsx
│   │   ├── imprint/page.tsx
│   │   ├── privacy-policy/page.tsx
│   │   ├── guides/
│   │   │   ├── page.tsx      # Guides index (lists all MDX guides)
│   │   │   └── [slug]/page.tsx  # Per-guide page (MDX render + Article/FAQ/HowTo JSON-LD)
│   │   └── routes/
│   │       └── [slug]/page.tsx  # Route pillar pages (studies, ausbildung, au pair, language course)
│   ├── components/
│   │   ├── AffiliateBox.tsx # Renders affiliate partners by category; disclosure included
│   │   ├── Breadcrumbs.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── NewsletterForm.tsx # Netlify Forms fallback + optional NEXT_PUBLIC_NEWSLETTER_ENDPOINT
│   │   ├── TimelineEstimator.tsx # Route-based planning sequence tool
│   │   └── CostCalculator.tsx / RouteQuiz.tsx / DocumentChecklistGenerator.tsx
│   ├── data/
│   │   ├── routes.ts         # Route definitions (slug, title, href, icon, forWho, highlights)
│   │   └── affiliates.ts     # Affiliate partner data (name, category, href, cta, note, badge)
│   └── lib/
│       ├── guides.ts         # MDX loader: getAllGuides, getGuideBySlug, getGuidesByRoute
│       └── site.ts           # Site config (SITE_NAME, SITE_URL, contact, description)
└── next.config.ts, tsconfig.json, eslint.config.mjs, package.json
```

### Route/pillar slugs

`src/data/routes.ts` defines the four routes:

| Slug | Path | Purpose |
|---|---|---|
| `studies` | `/routes/studies` | Study in Germany (student visa hub) |
| `ausbildung` | `/routes/ausbildung` | Ausbildung (vocational training hub) |
| `au-pair` | `/routes/au-pair` | Au pair hub |
| `language-course` | `/routes/language-course` | German language course visa hub |

Guide frontmatter `route` values: `"studies" | "ausbildung" | "au-pair" | "language-course" | "general"`.

## Site map / navigation

- **Home:** `/` – route cards, sections, lead magnet.
- **Routes (pillars):** `/routes/studies`, `/routes/ausbildung`, `/routes/au-pair`, `/routes/language-course`.
- **Guides index:** `/guides` – filterable guide browser by route and topic/stage.
- **Guide pages:** `/guides/<slug>` – one per MDX file; sidebar shows the parent route ("This guide is part of"), living-cost links, related routes, free checklist (newsletter), sources, and FAQ.
- **Tools:** `/tools/route-quiz`, `/tools/cost-calculator`, `/tools/document-checklist`, `/tools/timeline-estimator`, `/checklist`.
- **Legal/trust:** `/about`, `/contact`, `/disclaimer`, `/privacy-policy`, `/imprint`, `/editorial-policy` (including the review log).
- **Robots/sitemap:** `/robots.txt`, `/sitemap.xml`.

## Content workflow (add a new guide)

1. Create `content/guides/<slug>.mdx` with frontmatter:
   - `title`, `description`, `slug`, `route`, `publishedAt`, `updatedAt`, `lastReviewed`, `author`, `readingTime`, `keywords`, `faq`
2. Write practical, source-backed content. Include official links (Auswärtiges Amt, Make it in Germany, digital.diplo.de, embassy). Include: quick answer, requirements, step-by-step, costs table, common mistakes, FAQ, official sources, disclaimer.
3. Add affiliate blocks where relevant: `<AffiliateBox category="language|blocked-account|insurance" />`
4. Run `npm run build` to verify.

## SEO & trust foundations

- Metadata API (titles, descriptions, canonicals, OG/Twitter) per page.
- `sitemap.ts` + `robots.ts`.
- JSON-LD: Organization/WebSite (global), Article + FAQPage + HowTo + BreadcrumbList (guide pages).
- Clear disclaimers, affiliate disclosure, last-reviewed dates, and a public review log.
- Mobile-first, accessible UI (skip link, labels, focus styles, semantic nav).

## Monetization

- Affiliate links (language schools, blocked accounts/Sperrkonto, health insurance, etc.)
- Email lead magnet (free checklist) – Netlify Forms fallback works; set `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` to connect a real provider (ConvertKit/MailerLite/Beehiiv/custom API)

## Before launch checklist

See `docs/LAUNCH_INPUTS.md` for the owner-supplied details behind these items.

- [ ] Set real domain in `src/lib/site.ts` or `NEXT_PUBLIC_SITE_URL`
- [ ] Replace placeholder imprint details in `src/app/imprint/page.tsx`
- [ ] Connect newsletter form to an email provider + double opt-in as needed
- [ ] Add real affiliate tracking URLs/IDs in `src/data/affiliates.ts`
- [ ] Replace the fallback OG image (`public/og-default.png`) with a branded version if desired; confirm `src/app/icon.svg` and `src/app/apple-icon.png` are correct
- [ ] Review privacy/cookie compliance for your analytics + affiliate setup
- [ ] Replace the editorial-team byline with a named editor and verifiable bio
- [ ] Verify all visa facts against official sources

## Content strategy

See `docs/CONTENT_STRATEGY.md` for the keyword map, pillar pages, and first 10 articles.
