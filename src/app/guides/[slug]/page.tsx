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
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

const mdxComponents = {
  AffiliateBox,
};

const transitionGuides = [
  { slug: "after-language-course-next-step", label: "After a language course" },
  { slug: "student-to-job-seeker-germany", label: "Student to job-seeker permit" },
  { slug: "ausbildung-to-skilled-worker-germany", label: "Ausbildung to skilled worker" },
  { slug: "recognition-of-qualifications-in-germany", label: "Recognition of qualifications" },
];

const livingCostGuides = [
  { slug: "cost-of-living-in-germany-for-students-and-ausbildung", label: "Germany cost of living" },
  { slug: "cost-of-living-in-berlin-for-students-and-ausbildung", label: "Berlin" },
  { slug: "cost-of-living-in-munich-for-students-and-ausbildung", label: "Munich" },
  { slug: "cost-of-living-in-hamburg-for-students-and-ausbildung", label: "Hamburg" },
  { slug: "cost-of-living-in-cologne-for-students-and-ausbildung", label: "Cologne" },
  { slug: "cost-of-living-in-frankfurt-for-students-and-ausbildung", label: "Frankfurt" },
  { slug: "cost-of-living-in-leipzig-for-students-and-ausbildung", label: "Leipzig" },
  { slug: "cost-of-living-in-dresden-for-students-and-ausbildung", label: "Dresden" },
  { slug: "cost-of-living-in-stuttgart-for-students-and-ausbildung", label: "Stuttgart" },
  { slug: "cost-of-living-in-dusseldorf-for-students-and-ausbildung", label: "Düsseldorf" },
  { slug: "cost-of-living-in-nuremberg-for-students-and-ausbildung", label: "Nuremberg" },
  { slug: "cost-of-living-in-dortmund-for-students-and-ausbildung", label: "Dortmund" },
  { slug: "cost-of-living-in-hannover-for-students-and-ausbildung", label: "Hannover" },
  { slug: "cost-of-living-in-bremen-for-students-and-ausbildung", label: "Bremen" },
  { slug: "cost-of-living-in-essen-for-students-and-ausbildung", label: "Essen" },
];

const fundingGuides = [
  { slug: "proof-of-financial-resources-germany-visa", label: "Proof of funds options" },
  { slug: "daad-scholarships-for-international-students", label: "DAAD scholarships" },
  { slug: "scholarships-and-grants-for-international-students-in-germany", label: "Scholarships & grants" },
  { slug: "funding-options-for-ausbildung-in-germany", label: "Funding an Ausbildung" },
  { slug: "can-students-work-to-fund-living-costs-in-germany", label: "Working while studying" },
  { slug: "blocked-account-vs-sponsorship-germany", label: "Blocked account vs sponsorship" },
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

const decisionGuides = [
  { slug: "studienkolleg-vs-direct-entry-germany", label: "Studienkolleg vs direct entry" },
  { slug: "public-vs-private-health-insurance-germany-after-arrival", label: "Public vs private insurance" },
  { slug: "student-dorm-vs-wg-vs-private-flat-germany", label: "Dorm vs WG vs private flat" },
  { slug: "ausbildung-vs-university-in-germany", label: "Ausbildung vs university" },
  { slug: "ausbildung-vs-student-visa-vs-au-pair", label: "Ausbildung vs student vs au pair" },
  { slug: "blocked-account-vs-other-proof-of-funds-options-by-route", label: "Proof of funds by route" },
  { slug: "uni-assist-vs-direct-application-germany", label: "uni-assist vs direct application" },
  { slug: "aps-certificate-germany-who-needs-it-and-how-to-verify", label: "APS certificate basics" },
  { slug: "winter-vs-summer-intake-germany-university-planning", label: "Winter vs summer intake" },
  { slug: "warm-miete-vs-kaltmiete-germany-rent-deposit-contract-basics", label: "Warmmiete vs Kaltmiete" },
  { slug: "schufa-german-bank-account-sim-basics-for-newcomers", label: "SCHUFA, bank & SIM basics" },
  { slug: "how-to-verify-a-german-employer-or-admission-and-avoid-scams", label: "Verify employers & admission" },
  { slug: "german-embassy-appointment-and-document-checklist-mistakes", label: "Embassy appointment mistakes" },
  { slug: "family-reunification-basics-for-german-citizens-and-residents", label: "Family reunification basics" },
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
      { "@type": "HowToStep", name: "Prepare your documents", text: "Gather passport, application forms, contract/admission, proof of funds, insurance, and certified translations." },
      { "@type": "HowToStep", name: "Book your visa appointment", text: "Book an appointment at your local German embassy/consulate and pay the visa fee." },
      { "@type": "HowToStep", name: "Attend the appointment and wait for a decision", text: "Submit biometrics and documents, then track processing. Plan for several weeks." },
      { "@type": "HowToStep", name: "Travel to Germany and register", text: "Enter Germany, register your address (Anmeldung), and convert your visa to a residence permit if required." },
    ],
  };

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Breadcrumbs
          items={[
            { label: "Guides", href: "/guides" },
            ...(route ? [{ label: route.shortTitle, href: route.href }] : []),
            { label: meta.title },
          ]}
        />
        <div className="mt-6 grid gap-10 lg:grid-cols-3">
          <article className="lg:col-span-2">
            <header className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-brand">
                {route ? route.shortTitle : "Guide"}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {meta.title}
              </h1>
              <p className="mt-4 text-lg leading-8 text-muted">{meta.description}</p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                <span>By {meta.author}</span>
                <span aria-hidden="true">·</span>
                <span>Last reviewed {meta.lastReviewed}</span>
                <span aria-hidden="true">·</span>
                <span>{meta.readingTime}</span>
              </div>
              <p className="mt-2 text-xs text-muted">
                <Link href="/editorial-policy" className="underline hover:text-foreground">How we review and update guides</Link>
              </p>
            </header>

            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <strong>Accuracy note:</strong> Immigration rules change. This guide is for general information only — always verify with the{" "}
              <a className="underline" href="https://www.auswaertiges-amt.de/en" target="_blank" rel="noopener noreferrer">German Federal Foreign Office</a> or your local German embassy. Not legal advice.
            </div>

            <div className="prose prose-slate mt-8 max-w-none prose-headings:scroll-mt-24 prose-h2:text-2xl prose-h3:text-xl prose-a:text-brand">
              <MDXRemote source={content} components={mdxComponents} />
            </div>

            {meta.faq && meta.faq.length > 0 && (
              <section className="mt-12">
                <h2 className="text-2xl font-bold text-foreground">Frequently asked questions</h2>
                <div className="mt-4 space-y-4">
                  {meta.faq.map((f) => (
                    <details key={f.question} className="rounded-xl border border-border bg-white p-4 group">
                      <summary className="cursor-pointer font-medium text-foreground list-none flex items-center justify-between gap-4">
                        <span>{f.question}</span>
                        <span className="text-muted group-open:rotate-180 transition-transform" aria-hidden="true">▾</span>
                      </summary>
                      <p className="mt-3 text-sm leading-6 text-muted">{f.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-10 rounded-2xl border border-border bg-white p-5 text-sm text-muted">
              <p><strong className="text-foreground">Sources &amp; official references:</strong></p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                <li><a className="text-brand underline" href="https://www.auswaertiges-amt.de/en" target="_blank" rel="noopener noreferrer">German Federal Foreign Office (Auswärtiges Amt)</a></li>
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
              <p className="mt-2 text-sm text-muted">Documents, insurance, blocked account, and embassy prep — in one checklist.</p>
              <div className="mt-4">
                <NewsletterForm />
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-base font-semibold text-foreground">After you arrive</h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/first-30-days-in-germany-checklist">First 30 days checklist</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/anmeldung-germany-step-by-step">Anmeldung (address registration)</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/german-bank-account-for-newcomers">German bank account</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/switching-health-insurance-after-arrival">Switching health insurance</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/phone-and-transport-in-germany-for-newcomers">Phone &amp; transport</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/housing-in-germany-for-students-and-ausbildung">Housing guide</Link></li>
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-base font-semibold text-foreground">Planning your next step?</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {transitionGuides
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
              <h2 className="text-base font-semibold text-foreground">Living costs by city</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {livingCostGuides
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
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/warm-miete-vs-kaltmiete-germany-rent-deposit-contract-basics">Warmmiete vs Kaltmiete</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/schufa-german-bank-account-sim-basics-for-newcomers">SCHUFA, bank &amp; SIM</Link></li>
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
