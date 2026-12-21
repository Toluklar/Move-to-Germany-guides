import Link from "next/link";
import { ROUTES } from "@/data/routes";
import { getAllGuides } from "@/lib/guides";
import { NewsletterForm } from "@/components/NewsletterForm";

const trustPoints = [
  { label: "Source-checked", text: "Every guide links to official German authorities and shows when it was last reviewed." },
  { label: "Built for non-EU applicants", text: "Focused on the visas, documents, and real decisions that apply to your route." },
  { label: "Practical, not generic", text: "Checklists, comparisons, timelines, and clear next steps you can actually use." },
];

export default function Home() {
  const latest = getAllGuides().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="hero-surface relative overflow-hidden text-white">
        <div className="absolute inset-x-0 top-0 z-10 flex h-1" aria-hidden="true">
          <span className="flex-1 bg-[#111827]" />
          <span className="flex-1 bg-[#dc2626]" />
          <span className="flex-1 bg-[#f59e0b]" />
        </div>
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-24 right-[-6rem] h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-0 left-[-4rem] h-72 w-72 rounded-full bg-amber-300/10 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-18 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-emerald-100 backdrop-blur">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Independent guides for non-EU nationals
            </p>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.05]">
              Move to Germany
              <span className="mt-1 block bg-gradient-to-r from-emerald-300 via-emerald-200 to-amber-200 bg-clip-text text-transparent">
                with a plan that holds up.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200/90">
              Clear, source-checked guidance for studies, Ausbildung, au pair, a language course, or FSJ.
              Know the requirements, the documents, and the next move before you spend money.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#routes"
                className="inline-flex items-center rounded-xl bg-emerald-400 px-7 py-3.5 text-base font-semibold text-emerald-950 shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-300"
              >
                Choose your route
                <span className="ml-2" aria-hidden="true">&rarr;</span>
              </a>
              <Link
                href="/tools/route-quiz"
                className="inline-flex items-center rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Take the 2-minute quiz
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6 text-sm text-slate-300">
              <div>
                <p className="text-2xl font-semibold text-white">4</p>
                <p className="mt-0.5">real routes, explained</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">87+</p>
                <p className="mt-0.5">practical guides</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">Official</p>
                <p className="mt-0.5">sources linked in every guide</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5"><span className="text-emerald-300" aria-hidden="true">?</span>Last-reviewed dates</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5"><span className="text-emerald-300" aria-hidden="true">?</span>Official sources linked</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5"><span className="text-emerald-300" aria-hidden="true">?</span>No visa guarantees</span>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20 backdrop-blur sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-white">Pick a route</h2>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-200">Start here</span>
            </div>
            <ul className="mt-5 space-y-3">
              {ROUTES.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={r.href}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-emerald-300/40 hover:bg-white/[0.08]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl" aria-hidden="true">
                      {r.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-white group-hover:text-emerald-200 transition-colors">{r.shortTitle}</p>
                      <p className="mt-0.5 text-sm text-slate-300">{r.tagline}</p>
                    </div>
                    <span className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-200" aria-hidden="true">&rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-2 text-sm text-slate-300">
              <p>
                Not sure?{" "}
                <Link href="/tools/route-quiz" className="font-medium text-emerald-200 underline decoration-emerald-200/40 underline-offset-4 hover:text-emerald-100">
                  Take the 2-minute route quiz
                </Link>.
              </p>
              <p>
                Need proof of funds?{" "}
                <Link href="/tools/blocked-account-checker" className="font-medium text-amber-200 underline decoration-amber-200/40 underline-offset-4 hover:text-amber-100">
                  Verify the current blocked-account amount first
                </Link>.
              </p>
            </div>
          </div>
        </div>
        <div className="glow-line h-px w-full" aria-hidden="true" />
      </section>

      {/* Trust strip */}
      <section className="border-b border-border bg-[#fbfcfa]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
          {trustPoints.map((p) => (
            <div key={p.label} className="flex gap-4">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-brand">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              <div>
                <p className="font-semibold text-foreground">{p.label}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Routes */}
      <section id="routes" className="scroll-mt-20 border-b border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">The 4 main routes</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Pick the path that matches your goal
            </h2>
            <p className="mt-4 text-lg leading-8 text-muted">
              Different routes mean different requirements, costs, and timelines. We break each one down so you can choose with confidence.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {ROUTES.map((r) => (
              <article key={r.slug} className="card-lift group relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-white to-[#f6f9f7] p-7">
                <div className="absolute right-5 top-5 text-5xl opacity-[0.07] transition group-hover:opacity-[0.12]" aria-hidden="true">{r.icon}</div>
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-2xl ring-1 ring-emerald-100" aria-hidden="true">{r.icon}</span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">{r.shortTitle}</p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                      <Link href={r.href} className="hover:text-brand transition-colors">{r.title}</Link>
                    </h3>
                    <p className="mt-1 text-muted">{r.tagline}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-muted">{r.description}</p>
                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-foreground/70">Good fit if</p>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    {r.forWho.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-0.5 text-emerald-600" aria-hidden="true">
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex items-center justify-between gap-4 border-t border-border/70 pt-5">
                  <Link href={r.href} className="inline-flex items-center text-sm font-semibold text-brand hover:text-brand-dark">
                    Explore {r.shortTitle.toLowerCase()}
                    <span className="ml-2 transition group-hover:translate-x-1" aria-hidden="true">&rarr;</span>
                  </Link>
                  <span className="text-xs text-muted">Guide + checklist</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Start here */}
      <section id="how-it-works" className="scroll-mt-20 border-b border-border bg-[#f6f8f6]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">Start here</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">A smart first move beats a rushed one.</h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-muted">
              Use a quick tool, read the right guide, then verify before you pay. That order saves time, money, and stress.
            </p>
          </div>
          <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-sm text-emerald-950">
            <p className="font-semibold">Not sure where to start?</p>
            <p className="mt-1">Take the <Link href="/tools/route-quiz" className="font-medium text-brand underline underline-offset-4">route quiz</Link>, then build a <Link href="/tools/document-checklist" className="font-medium text-brand underline underline-offset-4">checklist</Link>, then verify the <Link href="/tools/blocked-account-checker" className="font-medium text-brand underline underline-offset-4">current blocked-account/proof-of-funds requirement</Link> before paying anyone.</p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              { step: "01", title: "Take the route quiz", text: "See which Germany pathway fits your goal and starting point.", href: "/tools/route-quiz", cta: "Start the quiz" },
              { step: "02", title: "Build your checklist", text: "Get a route-based document plan you can verify with your mission.", href: "/tools/document-checklist", cta: "Build checklist" },
              { step: "03", title: "Verify proof of funds", text: "Before depositing money, check the current blocked-account amount and accepted proof with official sources.", href: "/tools/blocked-account-checker", cta: "Open blocked-account checker" },
              { step: "04", title: "Verify before you pay", text: "Check offers, admissions, agents, and housing for red flags.", href: "/guides/how-to-verify-a-german-employer-or-admission-and-avoid-scams", cta: "Read verification guide" },
            ].map((s) => (
              <div key={s.step} className="card-lift flex flex-col rounded-2xl border border-border bg-white p-6">
                <p className="text-sm font-semibold tracking-[0.2em] text-emerald-700/70">{s.step}</p>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted">{s.text}</p>
                <Link href={s.href} className="mt-6 inline-flex items-center text-sm font-semibold text-brand hover:text-brand-dark">
                  {s.cta} <span className="ml-2" aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted">
            Prefer to read first? <Link href="/guides" className="font-medium text-brand underline underline-offset-4 hover:text-brand-dark">Browse all guides</Link>. Need a budget estimate too? <Link href="/tools/cost-calculator" className="font-medium text-brand underline underline-offset-4 hover:text-brand-dark">Use the cost calculator</Link>.
          </p>
        </div>
      </section>

      {/* Latest guides */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">Latest guides</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Practical answers, built for real decisions.</h2>
            </div>
            <Link href="/guides" className="inline-flex items-center rounded-xl border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-gray-50 transition-colors">
              View all guides <span className="ml-2" aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {latest.map((g, i) => (
              <article key={g.slug} className="card-lift group flex flex-col rounded-3xl border border-border bg-[#fbfcfa] p-7">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">{g.route.replace("-", " ")}</p>
                  <span className="text-xs font-medium text-muted">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold leading-7 tracking-tight text-foreground">
                  <Link href={`/guides/${g.slug}`} className="group-hover:text-brand transition-colors">{g.title}</Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted">{g.description}</p>
                <div className="mt-6 flex items-center justify-between gap-4 border-t border-border/70 pt-4 text-xs text-muted">
                  <span>Reviewed {g.lastReviewed}</span>
                  <Link href={`/guides/${g.slug}`} className="font-semibold text-brand">Read <span aria-hidden="true">&rarr;</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / lead magnet */}
      <section className="relative overflow-hidden bg-[#0f1f19] text-white">
        <div className="pointer-events-none absolute inset-0 hero-grid opacity-60" aria-hidden="true" />
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-200">Free checklist</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Get the Germany move checklist</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-200/90">
              A simple checklist covering documents, blocked account, insurance, and embassy prep — plus our best new guides. No spam, unsubscribe anytime.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-slate-200">
              {["Route-specific document checklist", "Blocked account & insurance basics", "Timeline from application to arrival"].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-200" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white p-7 text-foreground shadow-2xl shadow-black/20">
            <h3 className="text-lg font-semibold text-foreground">Send me the checklist</h3>
            <p className="mt-1 text-sm text-muted">One useful email at a time. Built for real planning.</p>
            <div className="mt-5">
              <NewsletterForm />
            </div>
            <p className="mt-4 text-xs leading-5 text-muted">
              By subscribing you agree to our <Link href="/privacy-policy" className="underline hover:text-foreground">Privacy Policy</Link>. We&apos;ll never sell your data.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
