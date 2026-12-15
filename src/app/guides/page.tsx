import type { Metadata } from "next";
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
        <GuidesBrowser guides={guides} />
      </div>
    </div>
  );
}
