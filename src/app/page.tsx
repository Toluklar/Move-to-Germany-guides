import Link from "next/link";
import { ROUTES } from "@/data/routes";
import { getAllGuides } from "@/lib/guides";
import { NewsletterForm } from "@/components/NewsletterForm";

export default function Home() {
  const latest = getAllGuides().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-brand">
              For non-EU nationals planning their move
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Your practical path to{" "}
              <span className="text-brand">moving to Germany</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
              Clear, up-to-date guides on visas, requirements, costs, and real
              next steps — whether you want to study, do an Ausbildung, work as
              an Au pair, or learn German in Germany.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#routes"
                className="inline-flex items-center rounded-lg bg-brand px-6 py-3 text-base font-semibold text-white hover:bg-brand-dark transition-colors"
              >
                Explore the 4 routes
              </a>
              <Link
                href="/guides/ausbildung-visa-requirements-2026"
                className="inline-flex items-center rounded-lg border border-border bg-white px-6 py-3 text-base font-semibold text-foreground hover:bg-gray-50 transition-colors"
              >
                Read the Ausbildung visa guide
              </Link>
            </div>
            <p className="mt-5 text-sm text-muted">
              Independent &amp; free. Some links are affiliate links —{" "}
              <Link href="/disclaimer" className="underline hover:text-foreground">
                see our disclosure
              </Link>.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-[#f3f7f4] p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-foreground">Which route fits you?</h2>
            <ul className="mt-4 space-y-4">
              {ROUTES.map((r) => (
                <li key={r.slug} className="flex gap-3">
                  <span className="mt-0.5 text-xl" aria-hidden="true">{r.icon}</span>
                  <div>
                    <Link href={r.href} className="font-medium text-foreground hover:text-brand underline-offset-2 hover:underline">
                      {r.shortTitle}
                    </Link>
                    <p className="text-sm text-muted">{r.tagline}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">
              Not sure yet?{" "}
              <a href="#how-it-works" className="font-medium text-brand underline underline-offset-2">See how we help you decide</a>.
            </p>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 text-sm">
          <div className="flex gap-3">
            <span className="text-brand font-bold" aria-hidden="true">✓</span>
            <p className="text-muted"><span className="font-medium text-foreground">Practical &amp; step-by-step.</span> Checklists, documents, timelines, and real costs.</p>
          </div>
          <div className="flex gap-3">
            <span className="text-brand font-bold" aria-hidden="true">✓</span>
            <p className="text-muted"><span className="font-medium text-foreground">Built for non-EU applicants.</span> Focused on the visas and rules that apply to you.</p>
          </div>
          <div className="flex gap-3">
            <span className="text-brand font-bold" aria-hidden="true">✓</span>
            <p className="text-muted"><span className="font-medium text-foreground">Transparent sources.</span> We link to official authorities and flag what to verify.</p>
          </div>
        </div>
      </section>

      {/* Routes */}
      <section id="routes" className="scroll-mt-20 border-b border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">The 4 main routes</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Pick the path that matches your goal
            </h2>
            <p className="mt-4 text-lg text-muted">
              Each route has different requirements, costs, and timelines. We break them down so you can choose confidently.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {ROUTES.map((r) => (
              <article key={r.slug} className={`rounded-2xl border p-6 ${r.color}`}>
                <div className="flex items-start gap-3">
                  <span className="text-3xl" aria-hidden="true">{r.icon}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      <Link href={r.href} className="hover:underline underline-offset-2">{r.title}</Link>
                    </h3>
                    <p className="mt-1 text-muted">{r.tagline}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-muted">{r.description}</p>
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">Good fit if:</p>
                  <ul className="mt-2 space-y-1 text-sm text-muted">
                    {r.forWho.map((item) => (
                      <li key={item} className="flex gap-2"><span className="text-brand" aria-hidden="true">•</span><span>{item}</span></li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5">
                  <Link href={r.href} className="inline-flex items-center text-sm font-semibold text-brand hover:text-brand-dark">
                    See the {r.shortTitle.toLowerCase()} guide <span className="ml-1" aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Start here */}
      <section id="how-it-works" className="scroll-mt-20 border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Start here</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Plan your move with the right first step</h2>
            <p className="mt-4 text-lg text-muted">
              Not sure where to begin? Use a quick tool, then follow the guides for your route.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "1",
                title: "Take the route quiz",
                text: "Answer a few questions to see which Germany pathway may fit your goals and situation.",
                href: "/tools/route-quiz",
                cta: "Start the quiz",
              },
              {
                step: "2",
                title: "Build a document checklist",
                text: "Create a route-based checklist so you know which documents to prepare and verify.",
                href: "/tools/document-checklist",
                cta: "Build your checklist",
              },
              {
                step: "3",
                title: "Estimate your costs",
                text: "Plan your monthly budget and common setup costs before you apply or book travel.",
                href: "/tools/cost-calculator",
                cta: "Estimate costs",
              },
              {
                step: "4",
                title: "Verify before you pay",
                text: "Check employers, admission letters, agents, and housing offers using official channels and scam red flags.",
                href: "/guides/how-to-verify-a-german-employer-or-admission-and-avoid-scams",
                cta: "Read the verification guide",
              },
            ].map((s) => (
              <div key={s.step} className="flex flex-col rounded-2xl border border-border bg-white p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white font-bold">{s.step}</div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">{s.text}</p>
                <Link
                  href={s.href}
                  className="mt-4 inline-flex items-center text-sm font-semibold text-brand hover:text-brand-dark hover:underline underline-offset-2"
                >
                  {s.cta} <span className="ml-1" aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">
            Prefer to read first?{" "}
            <Link href="/guides" className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark">
              Browse all guides
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Latest guides */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-brand">Latest guides</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Practical, no-fluff answers</h2>
            </div>
            <Link href="/guides" className="text-sm font-semibold text-brand hover:text-brand-dark">View all guides <span aria-hidden="true">&rarr;</span></Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {latest.map((g) => (
              <article key={g.slug} className="flex flex-col rounded-2xl border border-border bg-background p-6">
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
              A simple, printable checklist covering documents, blocked account, insurance, and embassy prep — plus our best new guides. No spam, unsubscribe anytime.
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
