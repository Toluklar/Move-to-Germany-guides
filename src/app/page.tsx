import Link from "next/link";
import { ROUTES } from "@/data/routes";
import { getAllGuides } from "@/lib/guides";
import { NewsletterForm } from "@/components/NewsletterForm";

const focusPoints = [
  {
    title: "Source-checked guidance",
    text: "Official links and last-reviewed dates on every guide.",
  },
  {
    title: "Built for non-EU applicants",
    text: "Visa steps, documents, and requirements that match your route.",
  },
  {
    title: "Practical next steps",
    text: "Checklists, costs, timelines, and what to verify before you pay.",
  },
  {
    title: "Independent & transparent",
    text: "Free guides with clear affiliate disclosures and no visa guarantees.",
  },
];

export default function Home() {
  const latest = getAllGuides().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-brand">
              For non-EU nationals planning a move to Germany
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              One clear plan.
              <span className="block text-brand">Four real routes to Germany.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Choose the path that fits your goal, then follow practical guides for
              requirements, documents, costs, and your next steps.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#routes"
                className="inline-flex items-center rounded-lg bg-brand px-6 py-3 text-base font-semibold text-white hover:bg-brand-dark transition-colors"
              >
                Explore the 4 routes
              </a>
              <Link
                href="/guides"
                className="inline-flex items-center rounded-lg border border-border bg-white px-6 py-3 text-base font-semibold text-foreground hover:bg-gray-50 transition-colors"
              >
                Browse all guides
              </Link>
            </div>
          </div>

          {/* 4 focus points */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {focusPoints.map((point, i) => (
              <div key={point.title} className="rounded-2xl border border-border bg-[#f7faf8] p-5">
                <p className="text-xs font-semibold tracking-[0.18em] text-brand">0{i + 1}</p>
                <h2 className="mt-3 text-base font-semibold text-foreground">{point.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Routes */}
      <section id="routes" className="scroll-mt-20 border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">The 4 main routes</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Pick the path that matches your goal
            </h2>
            <p className="mt-4 text-lg text-muted">
              Each route has different requirements, costs, and timelines. Start with the one that fits you best.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {ROUTES.map((r) => (
              <article key={r.slug} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-2xl ring-1 ring-emerald-100" aria-hidden="true">
                      {r.icon}
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">{r.shortTitle}</p>
                      <h3 className="mt-1 text-xl font-semibold text-foreground">
                        <Link href={r.href} className="hover:text-brand transition-colors">{r.title}</Link>
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-muted">{r.tagline}</p>

                <ul className="mt-5 space-y-2 text-sm text-muted">
                  {r.forWho.slice(0, 3).map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-0.5 text-brand" aria-hidden="true">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-4">
                  <Link href={r.href} className="inline-flex items-center text-sm font-semibold text-brand hover:text-brand-dark">
                    See {r.shortTitle.toLowerCase()} guide <span className="ml-1" aria-hidden="true">&rarr;</span>
                  </Link>
                  <span className="text-xs text-muted">Requirements • steps • costs</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 border-b border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">How to use this site</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">A simple order that saves time</h2>
            <p className="mt-4 text-lg text-muted">Start with the right route, then verify details before you spend money.</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { step: "1", title: "Choose your route", text: "Compare the 4 routes and pick the one that fits your goal, budget, and documents." },
              { step: "2", title: "Follow the checklist", text: "Use the guide for your route to prepare documents, insurance, proof of funds, and appointments." },
              { step: "3", title: "Verify and apply", text: "Double-check requirements with official sources before paying fees, booking travel, or signing contracts." },
            ].map((s) => (
              <div key={s.step} className="rounded-2xl border border-border bg-background p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white font-bold">{s.step}</div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest guides */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-brand">Latest guides</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Practical, no-fluff answers</h2>
            </div>
            <Link href="/guides" className="text-sm font-semibold text-brand hover:text-brand-dark">View all guides &rarr;</Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {latest.map((g) => (
              <article key={g.slug} className="flex flex-col rounded-2xl border border-border bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">{g.route.replace("-", " ")}</p>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  <Link href={`/guides/${g.slug}`} className="hover:underline underline-offset-2">{g.title}</Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">{g.description}</p>
                <p className="mt-4 text-xs text-muted">Updated {g.lastReviewed}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / lead magnet */}
      <section className="bg-[#f3f7f4]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Free checklist</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Get the Germany move checklist</h2>
            <p className="mt-4 text-lg text-muted">
              A simple checklist covering documents, proof of funds, insurance, and embassy prep - plus our best new guides. No spam, unsubscribe anytime.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-muted">
              {["Route-specific document checklist", "Blocked account & insurance basics", "Timeline from application to arrival"].map((t) => (
                <li key={t} className="flex gap-2"><span className="text-brand" aria-hidden="true">✓</span><span>{t}</span></li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
            <NewsletterForm />
            <p className="mt-3 text-xs text-muted">
              By subscribing you agree to our <Link href="/privacy-policy" className="underline">Privacy Policy</Link>. We&apos;ll never sell your data.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
