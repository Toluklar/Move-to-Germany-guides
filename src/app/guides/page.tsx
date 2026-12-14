import type { Metadata } from "next";
import Link from "next/link";
import { getAllGuides } from "@/lib/guides";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Guides to Moving to Germany",
  description:
    "Practical, step-by-step guides for non-EU nationals moving to Germany: student visa, Ausbildung, Au pair, language course visa, blocked account, insurance, and more.",
  alternates: { canonical: "/guides" },
};

const routeLabels: Record<string, string> = {
  studies: "Studies",
  ausbildung: "Ausbildung",
  "au-pair": "Au pair",
  "language-course": "Language course",
  general: "General",
};

export default function GuidesPage() {
  const guides = getAllGuides();
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Breadcrumbs items={[{ label: "Guides" }]} />
        <div className="mt-6 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">Guides</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Practical guides for your move to Germany
          </h1>
          <p className="mt-4 text-lg text-muted">
            Clear, honest answers on visas, requirements, costs, and paperwork — written for non-EU applicants.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {guides.map((g) => (
            <article key={g.slug} className="flex flex-col rounded-2xl border border-border bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                {routeLabels[g.route] || g.route}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-foreground">
                <Link href={`/guides/${g.slug}`} className="hover:text-brand hover:underline underline-offset-2">
                  {g.title}
                </Link>
              </h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">{g.description}</p>
              <div className="mt-4 flex items-center gap-3 text-xs text-muted">
                <span>Last reviewed {g.lastReviewed}</span>
                <span aria-hidden="true">•</span>
                <span>{g.readingTime}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
