import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Free Tools for Moving to Germany",
  description: "Free planning tools for non-EU nationals: blocked account checker, document checklist, move-cost calculator, timeline estimator, and printable checklist.",
  alternates: { canonical: "/tools" },
};

const tools = [

  {
    href: "/tools/blocked-account-checker",
    title: "Blocked account checker",
    desc: "Before you deposit money: verify the current required amount and accepted proof of funds with official sources.",
    tag: "Verify first",
  },
  {
    href: "/tools/document-checklist",
    title: "Document checklist generator",
    desc: "Build a route- and country-specific document checklist, then verify it against official mission sources.",
    tag: "Generator",
  },
  {
    href: "/tools/cost-calculator",
    title: "Move-to-Germany cost calculator",
    desc: "Estimate your upfront and first-month budget (travel, visa, insurance, housing, blocked account).",
    tag: "Calculator",
  },
  {
    href: "/tools/timeline-estimator",
    title: "Move-to-Germany timeline estimator",
    desc: "Get a practical planning sequence for your route, from research and documents to arrival and next steps.",
    tag: "Planner",
  },
  {
    href: "/checklist",
    title: "Move to Germany checklist",
    desc: "A printable step-by-step checklist from route choice to arrival registration.",
    tag: "Checklist",
  },
];

export default function ToolsPage() {
  return (
    <div className="bg-background">
      <section className="hero-surface relative overflow-hidden text-white">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18">
          <Breadcrumbs tone="dark" items={[{ label: "Tools", href: "/tools" }]} />
          <div className="mt-6 max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-emerald-100 backdrop-blur">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Free planning tools
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              Plan with confidence.
              <span className="block bg-gradient-to-r from-emerald-300 via-emerald-200 to-amber-200 bg-clip-text text-transparent">Verify before you pay.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200/90">
              Simple tools to help you plan your move to Germany. Results are informational only - always confirm requirements with your local German mission.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              <span className="flex items-center gap-2"><span className="text-emerald-300" aria-hidden="true">✓</span>No guessed amounts</span>
              <span className="flex items-center gap-2"><span className="text-emerald-300" aria-hidden="true">✓</span>Official-source reminders</span>
              <span className="flex items-center gap-2"><span className="text-emerald-300" aria-hidden="true">✓</span>Built for non-EU routes</span>
            </div>
          </div>
        </div>
        <div className="glow-line h-px w-full" aria-hidden="true" />
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className="card-lift group rounded-3xl border border-border bg-white p-7">
              <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-brand ring-1 ring-emerald-100">{t.tag}</span>
              <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground group-hover:text-brand transition-colors">{t.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted">{t.desc}</p>
              <p className="mt-6 inline-flex items-center text-sm font-semibold text-brand">Open tool <span className="ml-2 transition group-hover:translate-x-1" aria-hidden="true">&rarr;</span></p>
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-white p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">Helpful independent tool</p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-foreground">DeutschPraxis (German practice)</h2>
          <p className="mt-2 text-sm leading-7 text-muted">
            Free, independent practice app for everyday German situations in Germany (A1-C2), including appointments, housing, work, and exam-style practice. Useful while you prepare, but not a substitute for an official language course or certificate required by a mission, school, or employer.
          </p>
          <a href="https://toluklar-deutsch-praxis.netlify.app" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center text-sm font-semibold text-brand hover:underline">
            Open DeutschPraxis <span className="ml-2" aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          <strong>Important:</strong> These tools are for planning only. Visa rules, fees, and required proof can change. Always verify with the{" "}
          <a className="underline" href="https://www.auswaertiges-amt.de/en" target="_blank" rel="noopener noreferrer">German Federal Foreign Office</a> or your local German mission.
        </div>
      </div>
    </div>
  );
}
