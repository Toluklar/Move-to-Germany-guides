import type { Metadata } from "next";
import Link from "next/link";
import { getAllGuides } from "@/lib/guides";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GuidesBrowser } from "@/components/GuidesBrowser";

export const metadata: Metadata = {
  title: "Guides to Moving to Germany",
  description:
    "Practical, step-by-step guides for non-EU nationals moving to Germany: student visa, Ausbildung, Au pair, language course visa, blocked account, insurance, and more.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  const guides = getAllGuides();
  return (
    <div className="bg-background">
      <section className="hero-surface relative overflow-hidden text-white">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18">
          <Breadcrumbs tone="dark" items={[{ label: "Guides" }]} />
          <div className="mt-6 max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-emerald-100 backdrop-blur">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Source-checked practical guides
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              Practical guides for your
              <span className="block bg-gradient-to-r from-emerald-300 via-emerald-200 to-amber-200 bg-clip-text text-transparent">move to Germany</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200/90">
              Clear, honest answers on visas, requirements, costs, and paperwork ? written for non-EU applicants. Every guide links to official sources.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/tools/route-quiz" className="inline-flex items-center rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-300">Not sure? Take the route quiz</Link>
              <Link href="/tools/document-checklist" className="inline-flex items-center rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10">Build a document checklist</Link>
              <Link href="/glossary" className="inline-flex items-center rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10">Visa glossary</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              <span className="flex items-center gap-2"><span className="text-emerald-300" aria-hidden="true">?</span>Last-reviewed dates</span>
              <span className="flex items-center gap-2"><span className="text-emerald-300" aria-hidden="true">?</span>Official sources linked</span>
              <span className="flex items-center gap-2"><span className="text-emerald-300" aria-hidden="true">?</span>No visa guarantees</span>
            </div>
          </div>
        </div>
        <div className="glow-line h-px w-full" aria-hidden="true" />
      </section>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <GuidesBrowser guides={guides} />
      </div>
    </div>
  );
}
