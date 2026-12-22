import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Free Tools for Moving to Germany",
  description: "Free planning tools for non-EU nationals: route quiz, move-cost calculator, document checklist, timeline estimator, and printable checklist.",
  alternates: { canonical: "/tools" },
};

const tools = [
  {
    href: "/tools/route-quiz",
    title: "Which Germany route fits you?",
    desc: "Answer a few questions and get a recommended route (Studies, Ausbildung, Au pair, or Language course).",
    tag: "Quiz",
  },
  {
    href: "/tools/cost-calculator",
    title: "Move-to-Germany cost calculator",
    desc: "Estimate your upfront and first-month budget (travel, visa, insurance, housing, blocked account).",
    tag: "Calculator",
  },
  {
    href: "/tools/document-checklist",
    title: "Document checklist generator",
    desc: "Build a route- and country-specific document checklist, then verify it against official mission sources.",
    tag: "Generator",
  },
  {
    href: "/tools/blocked-account-checker",
    title: "Blocked account checker",
    desc: "Check what to verify for a blocked account or other proof of funds. No guessed amounts — official sources only.",
    tag: "Checker",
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
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Tools", href: "/tools" }]} />
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Free planning tools</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Simple tools to help you plan your move to Germany. Results are informational only — always confirm requirements with your local German mission.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <Link key={t.href} href={t.href} className="rounded-2xl border border-border bg-white p-6 hover:border-brand hover:shadow-sm transition-all">
            <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-brand">{t.tag}</span>
            <h2 className="mt-3 text-lg font-semibold text-foreground">{t.title}</h2>
            <p className="mt-2 text-sm text-muted">{t.desc}</p>
            <p className="mt-4 text-sm font-medium text-brand">Open tool →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
