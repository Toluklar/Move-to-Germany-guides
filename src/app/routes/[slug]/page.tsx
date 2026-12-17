import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ROUTES } from "@/data/routes";
import { getGuidesByRoute } from "@/lib/guides";
import { Breadcrumbs } from "@/components/Breadcrumbs";

type Props = { params: Promise<{ slug: string }> };

const TRANSITION_GUIDE: Record<string, { href: string; label: string; note: string }> = {
  studies: {
    href: "/guides/student-to-job-seeker-germany",
    label: "Student to job-seeker permit guide",
    note: "Plan your post-graduation transition before you finish your degree.",
  },
  ausbildung: {
    href: "/guides/ausbildung-to-skilled-worker-germany",
    label: "Ausbildung to skilled worker guide",
    note: "See how to move into qualified work after training.",
  },
  "au-pair": {
    href: "/guides/au-pair-to-ausbildung-transition",
    label: "Au pair to Ausbildung guide",
    note: "Use your au pair stay as a bridge to vocational training.",
  },
  "language-course": {
    href: "/guides/after-language-course-next-step",
    label: "After a language course: next step guide",
    note: "Compare what to prepare before your course ends.",
  },
};

const PROFESSION_GUIDES = [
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

const FUNDING_GUIDES = [
  { slug: "proof-of-financial-resources-germany-visa", label: "Proof of financial resources" },
  { slug: "blocked-account-vs-sponsorship-germany", label: "Blocked account vs. sponsorship" },
  { slug: "daad-scholarships-for-international-students", label: "DAAD scholarships" },
  { slug: "scholarships-and-grants-for-international-students-in-germany", label: "Scholarships & grants" },
  { slug: "funding-options-for-ausbildung-in-germany", label: "Funding an Ausbildung" },
  { slug: "can-students-work-to-fund-living-costs-in-germany", label: "Working while studying" },
  { slug: "blocked-account-vs-other-proof-of-funds-options-by-route", label: "Proof of funds by route" },
];

export function generateStaticParams() {
  return ROUTES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const route = ROUTES.find((r) => r.slug === slug);
  if (!route) return {};
  return {
    title: `${route.title} - Requirements, Visa Steps & Costs`,
    description: route.description,
    alternates: { canonical: `/routes/${route.slug}` },
  };
}

export default async function RoutePage({ params }: Props) {
  const { slug } = await params;
  const route = ROUTES.find((r) => r.slug === slug);
  if (!route) notFound();
  const guides = getGuidesByRoute(route.slug);
  const transition = TRANSITION_GUIDE[route.slug];

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Breadcrumbs items={[{ label: "Routes", href: "/#routes" }, { label: route.shortTitle }]} />
        <div className="mt-6 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Route guide</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              <span className="mr-2" aria-hidden="true">{route.icon}</span>
              {route.title}
            </h1>
            <p className="mt-4 text-lg leading-8 text-muted">{route.description}</p>

            <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h2 className="text-lg font-semibold text-foreground">Start here for this route</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted">
                <li>Confirm eligibility and the exact visa category on the official mission checklist.</li>
                <li>Use the <Link className="text-brand underline underline-offset-2" href="/tools/document-checklist">document checklist</Link> and <Link className="text-brand underline underline-offset-2" href="/tools/timeline-estimator">timeline estimator</Link> to plan your steps.</li>
                <li>Read the route guides below, then verify every requirement before paying fees or signing contracts.</li>
              </ol>
            </div>

            <div className="mt-8 rounded-2xl border border-border bg-white p-6">
              <h2 className="text-lg font-semibold text-foreground">Is this route right for you?</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {route.forWho.map((item) => (
                  <li key={item} className="flex gap-2"><span className="text-brand font-bold" aria-hidden="true">&#10003;</span><span>{item}</span></li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h2 className="text-2xl font-bold text-foreground">Key benefits</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {route.highlights.map((h) => (
                  <div key={h} className="rounded-xl border border-border bg-white p-4 text-sm text-foreground">
                    {h}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <h2 className="text-2xl font-bold text-foreground">Guides for this route</h2>
              <p className="mt-2 text-muted">Step-by-step articles to help you plan and apply.</p>
              <div className="mt-5 space-y-4">
                {guides.length === 0 && (
                  <p className="rounded-xl border border-border bg-white p-5 text-sm text-muted">
                    Guides for this route are coming soon. In the meantime, check our{" "}
                    <Link href="/guides" className="text-brand underline">full guides list</Link>.
                  </p>
                )}
                {guides.map((g) => (
                  <article key={g.slug} className="rounded-xl border border-border bg-white p-5">
                    <h3 className="text-lg font-semibold text-foreground">
                      <Link href={`/guides/${g.slug}`} className="hover:text-brand hover:underline underline-offset-2">
                        {g.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-muted">{g.description}</p>
                    <p className="mt-2 text-xs text-muted">Updated {g.lastReviewed} · {g.readingTime}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
              <p className="font-semibold">Important note</p>
              <p className="mt-1">
                Visa rules and requirements change. Always confirm details with the{" "}
                <a className="underline" href="https://www.auswaertiges-amt.de/en" target="_blank" rel="noopener noreferrer">German Federal Foreign Office</a>{" "}
                or your local German embassy/consulate before applying. This page is general information, not legal advice.
              </p>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-base font-semibold text-foreground">Other routes</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {ROUTES.filter((r) => r.slug !== route.slug).map((r) => (
                  <li key={r.slug}>
                    <Link href={r.href} className="text-muted hover:text-brand hover:underline underline-offset-2">
                      {r.icon} {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-base font-semibold text-foreground">Planning tools &amp; next steps</h2>
              <p className="mt-2 text-sm text-muted">Use these tools and guides to plan your next move.</p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/tools/route-quiz">
                    Route quiz: compare your options
                  </Link>
                </li>
                <li>
                  <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/tools/document-checklist">
                    Document checklist builder
                  </Link>
                </li>
                <li>
                  <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/tools/blocked-account-checker">
                    Blocked account checker
                  </Link>
                </li>
                <li>
                  <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/tools/cost-calculator">
                    Cost of living calculator
                  </Link>
                </li>
                <li>
                  <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/tools/timeline-estimator">
                    Timeline estimator
                  </Link>
                </li>
                <li>
                  <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/proof-of-financial-resources-germany-visa">
                    Proof of financial resources
                  </Link>
                </li>
                <li>
                  <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/cost-of-living-in-germany-for-students-and-ausbildung">
                    Cost of living guide
                  </Link>
                </li>
                <li>
                  <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/recognition-of-qualifications-in-germany">
                    Recognition of qualifications
                  </Link>
                </li>
                {transition && (
                  <li>
                    <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href={transition.href}>
                      {transition.label}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">{transition.note}</p>
                  </li>
                )}
              </ul>
            </div>

            {route.slug === "ausbildung" && (
              <div className="rounded-2xl border border-border bg-white p-5">
                <h2 className="text-base font-semibold text-foreground">Ausbildung by profession</h2>
                <p className="mt-2 text-sm text-muted">Practical guides for common training fields.</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {PROFESSION_GUIDES.map((g) => (
                    <li key={g.slug}>
                      <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href={`/guides/${g.slug}`}>
                        {g.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-base font-semibold text-foreground">Funding &amp; proof of funds</h2>
              <p className="mt-2 text-sm text-muted">Verify amounts and options with official sources.</p>
              <ul className="mt-3 space-y-2 text-sm">
                {FUNDING_GUIDES.map((g) => (
                  <li key={g.slug}>
                    <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href={`/guides/${g.slug}`}>
                      {g.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border bg-white p-5">
              <h2 className="text-base font-semibold text-foreground">After you arrive</h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/first-30-days-in-germany-checklist">First 30 days checklist</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/anmeldung-germany-step-by-step">Anmeldung</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/german-bank-account-for-newcomers">Bank account</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/switching-health-insurance-after-arrival">Health insurance switch</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/phone-and-transport-in-germany-for-newcomers">Phone &amp; transport</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/housing-in-germany-for-students-and-ausbildung">Housing</Link></li>
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <h2 className="text-base font-semibold text-foreground">Free move-to-Germany checklist</h2>
              <p className="mt-2 text-sm text-muted">Get the document checklist and our best guides by email.</p>
              <Link href="/#newsletter" className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
                Get the free checklist
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
