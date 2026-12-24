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
  "fsj-bfd": {
    href: "/guides/fsj-bfd-to-ausbildung-germany",
    label: "FSJ/BFD to Ausbildung guide",
    note: "See how voluntary service can support a realistic next step (no guarantee).",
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
      <section className="hero-surface relative overflow-hidden text-white">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18">
          <Breadcrumbs tone="dark" items={[{ label: "Routes", href: "/#routes" }, { label: route.shortTitle }]} />
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-emerald-100 backdrop-blur">
                <span aria-hidden="true">{route.icon}</span>
                Route guide
              </p>
              <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">{route.title}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200/90">{route.description}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/tools/document-checklist" className="inline-flex items-center rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-300">Build document checklist</Link>
                <Link href="/tools/timeline-estimator" className="inline-flex items-center rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10">Plan your timeline</Link>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur">
              <p className="text-sm font-semibold text-white">Start here for this route</p>
              <ol className="mt-4 space-y-3 text-sm text-slate-200">
                <li className="flex gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-xs font-semibold text-emerald-200">1</span><span>Confirm eligibility and the exact visa category on your official mission checklist.</span></li>
                <li className="flex gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-xs font-semibold text-emerald-200">2</span><span>Use the checklist and timeline tools to plan documents, appointments, and costs.</span></li>
                <li className="flex gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-xs font-semibold text-emerald-200">3</span><span>Read the route guides below and verify every requirement before paying or signing.</span></li>
              </ol>
            </div>
          </div>
        </div>
        <div className="glow-line h-px w-full" aria-hidden="true" />
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="rounded-3xl border border-border bg-white p-7">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">Is this route right for you?</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                {route.forWho.map((item) => (
                  <li key={item} className="flex gap-3"><span className="mt-0.5 text-emerald-600" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span>{item}</span></li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">Key benefits</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">Why people choose this route</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {route.highlights.map((h) => (
                  <div key={h} className="card-lift rounded-2xl border border-border bg-white p-5 text-sm leading-6 text-foreground">
                    {h}
                  </div>
                ))}
              </div>
            </div>

            {route.slug === "language-course" && (
              <div className="mt-10 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">Practice German</p>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">Practice real-life German with DeutschPraxis</h2>
                    <p className="mt-3 text-sm leading-7 text-muted">
                      Learning the rules is one thing — using German in real situations is another. <strong className="text-foreground">DeutschPraxis</strong> is a free, independent practice app for everyday German in Germany (A1–C2), with situation-based units, vocabulary, grammar, speaking/writing practice, and exam prep. It can support your preparation, but it does not replace an intensive course or official language proof required for a visa, admission, or employer.
                    </p>
                    <ul className="mt-4 grid gap-2 text-sm text-muted sm:grid-cols-2">
                      <li className="flex gap-2"><span className="text-emerald-600" aria-hidden="true">✓</span><span>Real situations (Bürgeramt, doctor, housing, work)</span></li>
                      <li className="flex gap-2"><span className="text-emerald-600" aria-hidden="true">✓</span><span>Vocabulary, grammar, and stories</span></li>
                      <li className="flex gap-2"><span className="text-emerald-600" aria-hidden="true">✓</span><span>Speaking and writing practice</span></li>
                      <li className="flex gap-2"><span className="text-emerald-600" aria-hidden="true">✓</span><span>Useful alongside your language-course plan</span></li>
                    </ul>
                  </div>
                  <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand ring-1 ring-emerald-200">External app</span>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="https://toluklar-deutsch-praxis.netlify.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark">
                    Open DeutschPraxis <span className="ml-2" aria-hidden="true">↗</span>
                  </a>
                  <Link href="/guides/german-language-course-types-and-intensity" className="inline-flex items-center rounded-xl border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground hover:bg-gray-50">
                    Choose the right course type
                  </Link>
                </div>
                <p className="mt-4 text-xs text-muted">Independent external resource: DeutschPraxis has its own terms and privacy policy. Review them before creating an account.</p>
              </div>
            )}

            <div className="mt-10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">Guides</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground">Guides for this route</h2>
              <p className="mt-2 text-muted">Step-by-step articles to help you plan and apply.</p>
              <div className="mt-5 space-y-4">
                {guides.length === 0 && (
                  <p className="rounded-2xl border border-border bg-white p-5 text-sm text-muted">
                    Guides for this route are coming soon. In the meantime, check our{" "}
                    <Link href="/guides" className="text-brand underline">full guides list</Link>.
                  </p>
                )}
                {guides.map((g) => (
                  <article key={g.slug} className="card-lift rounded-2xl border border-border bg-white p-6">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      <Link href={`/guides/${g.slug}`} className="hover:text-brand hover:underline underline-offset-2">
                        {g.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-muted">{g.description}</p>
                    <p className="mt-3 text-xs text-muted">Updated {g.lastReviewed} · {g.readingTime}</p>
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
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/tools/blocked-account-checker">Blocked account checker</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/tools/cost-calculator">Cost of living calculator</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/proof-of-financial-resources-germany-visa">Proof of financial resources</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/cost-of-living-in-germany-for-students-and-ausbildung">Cost of living guide</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/recognition-of-qualifications-in-germany">Recognition of qualifications</Link></li>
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

            {route.slug !== "language-course" && (
              <div className="rounded-2xl border border-border bg-white p-5">
                <h2 className="text-base font-semibold text-foreground">German practice (independent)</h2>
                <p className="mt-2 text-sm text-muted">
                  Practising everyday German (appointments, housing, work) can make the first months easier.
                </p>
                <a
                  href="https://toluklar-deutsch-praxis.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex text-sm font-medium text-brand hover:underline underline-offset-2"
                >
                  DeutschPraxis (free practice app)
                </a>
                <p className="mt-2 text-xs text-muted">Supplement only — not a substitute for official requirements or certified courses.</p>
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
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/tax-id-germany-after-anmeldung">Tax ID (IdNr) after Anmeldung</Link></li>
                <li><Link className="text-muted hover:text-brand hover:underline underline-offset-2" href="/guides/auslaenderbehoerde-residence-permit-appointment-basics">Ausländerbehörde appointment</Link></li>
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
