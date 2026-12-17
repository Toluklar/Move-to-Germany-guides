import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ToolTrustNote } from "@/components/ToolTrustNote";
import { ToolRelatedGuides } from "@/components/ToolRelatedGuides";
import { RouteQuiz } from "@/components/RouteQuiz";

export const metadata: Metadata = {
  title: "Which Germany Route Fits You? (Quiz)",
  description: "Free quiz for non-EU nationals: find whether Study, Ausbildung, Au pair, or a Language Course is the best route to Germany for you.",
  alternates: { canonical: "/tools/route-quiz" },
};

export default function RouteQuizPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Tools", href: "/tools" }, { label: "Route quiz", href: "/tools/route-quiz" }]} />
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Which Germany route fits you?</h1>
      <p className="mt-3 text-muted">
        Answer a few quick questions. We’ll suggest the most suitable route and the next guides to read. This is not legal advice.
      </p>
      <ToolTrustNote />
      <div className="mt-8">
        <RouteQuiz />
      </div>
      <ToolRelatedGuides slugs={["ausbildung-vs-student-visa-vs-au-pair","germany-student-visa-requirements","ausbildung-visa-requirements-2026","winter-vs-summer-intake-germany-university-planning"]} title="Guides to read next" />
    </div>
  );
}
