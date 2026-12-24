import Link from "next/link";
import { ROUTES } from "@/data/routes";

const routeCards = [
  {
    slug: "studies",
    title: "Studies",
    description: "Get a degree at a German university",
    cta: "Explore Studies",
    accent: "bg-[#2f7d6d]",
    iconBg: "bg-[#edf7f4] text-[#2f7d6d]",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M7 10.7V14c0 1.7 2.2 3 5 3s5-1.3 5-3v-3.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M21 9v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    slug: "ausbildung",
    title: "Ausbildung",
    description: "Earn while you learn a skilled trade",
    cta: "Explore Ausbildung",
    accent: "bg-[#d89a2b]",
    iconBg: "bg-[#fbf5e8] text-[#c48712]",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M14.5 6.5 17.5 9.5 8.8 18.2 5.3 18.7 5.8 15.2 14.5 6.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M12.8 8.2 15.8 11.2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 20h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    slug: "au-pair",
    title: "Au Pair",
    description: "Live with a host family and learn German",
    cta: "Explore Au Pair",
    accent: "bg-[#4f86c6]",
    iconBg: "bg-[#eef5fc] text-[#4f86c6]",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M16.5 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3.5 19c0-2.8 2.2-5 5.5-5s5.5 2.2 5.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M14.5 19c0-2 1.4-3.6 3.5-4.2 1.6.4 2.8 1.4 3.5 2.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    slug: "language-course",
    title: "Language Course",
    description: "Come to Germany to learn German intensively",
    cta: "Explore Language Course",
    accent: "bg-[#2f9c99]",
    iconBg: "bg-[#eef9f8] text-[#2f9c99]",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 6.5h8A2.5 2.5 0 0 1 15.5 9v8.5H7.5A2.5 2.5 0 0 1 5 15V6.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M15.5 8H17A2 2 0 0 1 19 10v7.5h-8" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M8 10h4M8 13h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    slug: "fsj-bfd",
    title: "FSJ / BFD",
    description: "Do voluntary social or civic service in Germany",
    cta: "Explore FSJ / BFD",
    accent: "bg-[#c86b5a]",
    iconBg: "bg-[#fcf3f1] text-[#c86b5a]",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 20s-7-4.4-7-9.5A4.5 4.5 0 0 1 12 8a4.5 4.5 0 0 1 7 2.5C19 15.6 12 20 12 20Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M12 8v4l2.5 1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

const steps = [
  { num: "01", title: "Choose your route", text: "Pick the path that fits your goal." },
  { num: "02", title: "Build your checklist", text: "Know the documents before you apply." },
  { num: "03", title: "Verify proof of funds", text: "Check the current official requirement." },
  { num: "04", title: "Verify before you pay", text: "Confirm offers, providers, and next steps." },
];

export default function Home() {
  const routeBySlug = Object.fromEntries(ROUTES.map((r) => [r.slug, r]));

  return (
    <main className="bg-background text-foreground">
      {/* Hero */}
      <section className="border-b border-border bg-[linear-gradient(180deg,#fbfdff_0%,#f3f7fb_100%)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium text-muted shadow-sm">
              For non-EU nationals planning a move to Germany
            </p>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Move to Germany with a plan that holds up.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
              Clear, source-checked guidance for non-EU nationals — studies, Ausbildung, au pair, or language course.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#routes"
                className="inline-flex w-full items-center justify-center rounded-lg bg-brand px-6 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-brand-dark sm:w-auto"
              >
                Choose your route
              </a>
              <Link
                href="/tools/document-checklist"
                className="inline-flex w-full items-center justify-center rounded-lg border border-[#9fb2c8] bg-surface px-6 py-3.5 text-base font-semibold text-brand transition hover:border-[#7f98b5] hover:bg-[#f8fbff] sm:w-auto"
              >
                Free document checklist
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
              {[
                "Official sources linked",
                "Last-reviewed dates",
                "No visa guarantees",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#eaf3f1] text-[#2f7d6d]" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4 10-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Focus points / routes */}
      <section id="routes" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              <span className="text-[#2f6f9c]">5 focus points</span>
              <span className="text-[#9aabbc]"> – </span>
              Pick the path that matches your goal.
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted">
              Each route has different requirements, costs, and timelines. Start with the one that fits you best.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {routeCards.map((card) => {
              const route = routeBySlug[card.slug];
              const href = route?.href ?? `/routes/${card.slug}`;
              return (
                <article
                  key={card.slug}
                  className="card-lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-[0_8px_24px_-18px_rgba(23,32,51,0.35)] sm:p-7"
                >
                  <div className={`absolute inset-y-0 left-0 w-1.5 ${card.accent}`} aria-hidden="true" />
                  <div className="flex items-start gap-5">
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${card.iconBg}`}>
                      {card.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">Route</p>
                      <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink">{card.title}</h3>
                      <p className="mt-3 text-base leading-7 text-muted">{card.description}</p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                    <Link
                      href={href}
                      className="inline-flex items-center gap-2 text-base font-semibold text-brand transition group-hover:text-brand-dark"
                    >
                      {card.cta}
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                    <span className="text-sm text-muted">Guide + checklist</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Smart first moves */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2f6f9c]">Smart first moves</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">A simple order that saves time and stress.</h2>
            </div>
            <Link href="/tools/blocked-account-checker" className="text-sm font-semibold text-brand hover:text-[#163252]">
              Verify proof of funds →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step) => (
              <div key={step.num} className="rounded-2xl border border-border bg-[#fbfcfe] p-5">
                <p className="text-sm font-bold tracking-[0.14em] text-[#2f7d8f]">{step.num}</p>
                <h3 className="mt-3 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Helpful free tool */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 sm:p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">While you prepare</p>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-ink">Practise everyday German before you arrive</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
              <a href="https://toluklar-deutsch-praxis.netlify.app" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline underline-offset-2">DeutschPraxis</a>{" "}
              is a free, independent practice app for real-life German situations in Germany (appointments, housing, doctor, work). It can support your daily practice alongside a course, but it is not a substitute for official language requirements or certified courses.
            </p>
          </div>
        </div>
      </section>

      {/* Trust / note */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
          <div className="rounded-2xl border border-border bg-surface px-6 py-5 shadow-[0_6px_18px_-16px_rgba(23,32,51,0.35)]">
            <p className="text-sm leading-7 text-muted">
              <span className="font-semibold text-ink">Before you pay or apply:</span>{" "}
              visa rules and proof-of-funds amounts can change. Always confirm details with official German embassy/consulate and authority sources linked in our guides.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
