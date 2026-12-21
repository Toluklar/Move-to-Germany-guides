import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllGuides, getGuideBySlug } from "@/lib/guides";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AffiliateBox } from "@/components/AffiliateBox";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import { ROUTES } from "@/data/routes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  const { meta } = guide;
  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: { canonical: `/guides/${meta.slug}` },
    openGraph: {
      type: "article",
      title: meta.title,
      description: meta.description,
      url: absoluteUrl(`/guides/${meta.slug}`),
      publishedTime: meta.publishedAt,
      modifiedTime: meta.updatedAt,
      authors: [meta.author],
    },
  };
}

function pickAffiliateCategory(slug: string, route: string): "language" | "blocked-account" | "insurance" | "housing" | "money" | null {
  if (slug.includes("blocked-account") || slug.includes("proof-of-financial") || slug.includes("sponsorship")) return "blocked-account";
  if (slug.includes("health-insurance") || slug.includes("insurance")) return "insurance";
  // FSJ has no dedicated affiliate category; avoid irrelevant product boxes.
  if (slug.includes("learn-german") || route === "language-course" || slug.includes("language")) return "language";
  if (slug.includes("housing") || slug.includes("accommodation") || slug.includes("rent")) return "housing";
  if (slug.includes("bank-account") || slug.includes("schufa")) return "money";
  return null;
}

const decisionGuides = [
  { slug: "blocked-account-vs-other-proof-of-funds-options-by-route", label: "Proof of funds by route" },
  { slug: "uni-assist-vs-direct-university-application-germany", label: "Uni-assist vs direct application" },
  { slug: "aps-certificate-germany-who-needs-it-and-how-to-verify", label: "APS: who needs it" },
  { slug: "winter-vs-summer-intake-germany-timeline-checklist", label: "Winter vs summer intake" },
  { slug: "warmmiete-vs-kaltmiete-germany-rent-deposit-contract-basics", label: "Warmmiete vs Kaltmiete" },
  { slug: "schufa-german-bank-account-sim-basics-for-newcomers", label: "SCHUFA, bank & SIM basics" },
];

const professionGuides = [
  { slug: "ausbildung-in-nursing-germany", label: "Nursing" },
  { slug: "ausbildung-in-it-germany", label: "IT" },
  { slug: "ausbildung-in-hospitality-germany", label: "Hospitality" },
  { slug: "ausbildung-in-logistics-germany", label: "Logistics" },
  { slug: "ausbildung-in-mechatronics-germany", label: "Mechatronics" },
  { slug: "ausbildung-in-electrical-germany", label: "Electrical" },
  { slug: "ausbildung-in-culinary-germany", label: "Culinary" },
  { slug: "ausbildung-in-automotive-mechatronics-germany", label: "Automotive mechatronics" },
  { slug: "ausbildung-in-retail-sales-germany", label: "Retail sales" },
  { slug: "ausbildung-in-warehouse-specialist-germany", label: "Warehouse specialist" },
  { slug: "ausbildung-in-dental-medical-assistant-germany", label: "Dental/medical assistant" },
  { slug: "ausbildung-in-hotel-specialist-germany", label: "Hotel specialist" },
  { slug: "ausbildung-in-baker-germany", label: "Baker" },
  { slug: "ausbildung-in-construction-germany", label: "Construction" },
];

const fundingGuides = [
  { slug: "proof-of-financial-resources-germany-visa", label: "Proof of financial resources" },
  { slug: "blocked-account-vs-sponsorship-germany", label: "Blocked account vs. sponsorship" },
  { slug: "blocked-account-vs-other-proof-of-funds-options-by-route", label: "Proof of funds by route" },
  { slug: "daad-scholarships-for-international-students", label: "DAAD scholarships" },
  { slug: "scholarships-and-grants-for-international-students-in-germany", label: "Scholarships & grants" },
  { slug: "funding-options-for-ausbildung-in-germany", label: "Funding an Ausbildung" },
  { slug: "can-students-work-to-fund-living-costs-in-germany", label: "Working while studying" },
  { slug: "tuition-fees-in-germany-public-vs-private", label: "Tuition fees in Germany" },
];

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();
  const { meta, content } = guide;
  const route = ROUTES.find((r) => r.slug === meta.route);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.description,
    datePublished: meta.publishedAt,
    dateModified: meta.updatedAt,
    author: { "@type": "Organization", name: meta.author, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: absoluteUrl(`/guides/${meta.slug}`),
    inLanguage: "en",
  };

  const faqJsonLd = meta.faq && meta.faq.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: meta.faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  } : null;

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: meta.title,
    description: meta.description,
    step: [
      { "@type": "HowToStep", name: "Confirm you meet the requirements", text: "Check the eligibility criteria for your route (age, language level, contract/admission, and funds)." },
      { "@type": "HowToStep", name: "Prepare your documents", text: "Collect the documents listed in this guide and verify the exact list with your local German mission." },
      { "@type": "HowToStep", name: "Book your appointment and apply", text: "Book a visa appointment, submit your application, and pay the fee at your local embassy/consulate or visa centre." },
      { "@type": "HowToStep", name: "Arrive and complete registration", text: "After arrival, register your address (Anmeldung) and follow the next steps for your residence permit." },
    ],
  };

  const affiliateCategory = pickAffiliateCategory(meta.slug, meta.route);
  const mdxComponents = { AffiliateBox };

  return (
    <div className="bg-background">
      <section className="hero-surface relative overflow-hidden text-white">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Guides", href: "/guides" },
              ...(route ? [{ label: route.shortTitle, href: route.href }] : []),
              { label: meta.title },
            ]}
          />
          <div className="mt-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              {route && (
                <Link href={route.href} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-emerald-100 backdrop-blur hover:bg-white/10">
                  <span aria-hidden="true">{route.icon}</span>{route.shortTitle}
                </Link>
              )}
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">{meta.readingTime}</span>
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">Last reviewed {meta.lastReviewed}</span>
            </div>
            <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">{meta.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200/90">{meta.description}</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
              <span className="flex items-center gap-2"><span className="text-emerald-300" aria-hidden="true">?</span>Official sources linked</span>
              <span className="flex items-center gap-2"><span className="text-emerald-300" aria-hidden="true">?</span>No visa guarantees</span>
              <span className="flex items-center gap-2"><span className="text-emerald-300" aria-hidden="true">?</span>Verify with your local mission</span>
            </div>
          </div>
        </div>
        <div className="glow-line h-px w-full" aria-hidden="true" />
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-3">
          <article className="lg:col-span-2">
            <div className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border pb-5 text-sm text-muted">
                <span>By <span className="font-medium text-foreground">{meta.author}</span></span>
                <span aria-hidden="true" className="text-border">?</span>
                <span>Updated <time dateTime={meta.updatedAt}>{meta.updatedAt}</time></span>
                <span aria-hidden="true" className="text-border">?</span>
                <span>Reviewed <time dateTime={meta.lastReviewed}>{meta.lastReviewed}</time></span>
              </div>

              <div className="prose mt-8 max-w-none prose-headings:scroll-mt-24 prose-headings:font-semibold prose-a:text-brand prose-a:underline-offset-2 prose-table:text-sm">
                <MDXRemote source={content} components={mdxComponents} />
              </div>
            </div>

            {affiliateCategory && (
              <AffiliateBox
                category={affiliateCategory}
                description="These services may help with this step. Compare options, read the terms, and confirm they fit your visa route before paying."
              />
            )}

            <div className="mt-10 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Free checklist</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">Get the move-to-Germany checklist</h2>
              <p className="mt-2 max-w-2xl text-muted">A step-by-step list covering documents, housing, insurance, and arrival admin. We&apos;ll also send our most useful guides.</p>
              <div className="mt-5 max-w-md">
                <NewsletterForm />
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
              <p className="font-semibold">Accuracy &amp; sources</p>
              <p className="mt-1">
                This guide is for general information only. Rules, fees, processing times, and document requirements can change and may vary by country and embassy. Always verify with official sources before you apply or pay for services.
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li><a className="text-brand underline" href="https://www.auswaertiges-amt.de/en" target="_blank" rel="noopener noreferrer">German Federal Foreign Office (visa rules)</a></li>
                <li><a className="text-brand underline" href="https://www.make-it-in-germany.com/en/" target="_blank" rel="noopener noreferrer">Make it in Germany (official portal)</a></li>
                <li><a className="text-brand underline" href="https://digital.diplo.de/visa" target="_blank" rel="noopener noreferrer">German Consular Services Portal (digital.diplo.de)</a></li>
              </ul>
              <p className="mt-3">Last reviewed: {meta.lastReviewed}. Found an error? <Link href="/contact" className="text-brand underline">Let us know</Link>.</p>
            </div>
          </article>

          <aside className="space-y-6">
            {route && (
              <div className="rounded-2xl border border-border bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">This guide is part of</p>
                <Link href={route.href} className="mt-2 block text-base font-semibold text-foreground hover:text-brand">
                  {route.icon} {route.title}
                </Link>
                <p className="mt-2 text-sm text-muted">{route.tagline}</p>
              </div>
            )}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <h2 className="text-base font-semibold text-foreground">Free move-to-Germany checklist</h2>
              <p className="mt-2 text-sm text-muted">Get a step-by-step checklist for your move.</p>
              <Link href="/#newsletter" className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
                Get the free checklist
              </Link>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-base font-semibold text-foreground">Decision guides</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {decisionGuides
                  .filter((g) => g.slug !== meta.slug)
                  .map((g) => (
                    <li key={g.slug}>
                      <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href={`/guides/${g.slug}`}>
                        {g.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-base font-semibold text-foreground">Trust &amp; newcomer setup</h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/how-to-verify-a-german-employer-or-admission-and-avoid-scams">Verify employers &amp; admission</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/german-embassy-appointment-and-document-checklist-mistakes">Embassy appointment mistakes</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/family-reunification-basics-for-german-citizens-and-residents">Family reunification basics</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/tax-id-germany-after-anmeldung">Tax ID (IdNr) after Anmeldung</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/auslaenderbehoerde-residence-permit-appointment-basics">Ausl?nderbeh?rde appointment basics</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/warmmiete-vs-kaltmiete-germany-rent-deposit-contract-basics">Warmmiete vs Kaltmiete</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/schufa-german-bank-account-sim-basics-for-newcomers">SCHUFA, bank &amp; SIM basics</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/glossary">Visa glossary</Link></li>
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-base font-semibold text-foreground">Funding &amp; support</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {fundingGuides
                  .filter((g) => g.slug !== meta.slug)
                  .map((g) => (
                    <li key={g.slug}>
                      <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href={`/guides/${g.slug}`}>
                        {g.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-base font-semibold text-foreground">Ausbildung by profession</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {professionGuides
                  .filter((g) => g.slug !== meta.slug)
                  .map((g) => (
                    <li key={g.slug}>
                      <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href={`/guides/${g.slug}`}>
                        {g.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-base font-semibold text-foreground">Planning tools</h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/tools/route-quiz">Which route fits you?</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/tools/document-checklist">Document checklist generator</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/tools/blocked-account-checker">Blocked account checker</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/tools/timeline-estimator">Timeline estimator</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/tools/cost-calculator">Cost calculator</Link></li>
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-base font-semibold text-foreground">Related routes</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {ROUTES.map((r) => (
                  <li key={r.slug}>
                    <Link href={r.href} className="text-muted hover:text-brand hover:underline underline-offset-2">{r.icon} {r.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
      {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />}
    </div>
  );
}
