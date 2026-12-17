import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ToolTrustNote } from "@/components/ToolTrustNote";
import { ToolRelatedGuides } from "@/components/ToolRelatedGuides";
import { TimelineEstimator } from "@/components/TimelineEstimator";

export const metadata: Metadata = {
  title: "Germany Move Timeline Estimator",
  description:
    "Plan your move to Germany with a route-based timeline sequence. Get practical next steps for studies, Ausbildung, au pair, or language courses.",
  alternates: { canonical: "/tools/timeline-estimator" },
};

export default function TimelineEstimatorPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs
        items={[
          { label: "Tools", href: "/tools" },
          { label: "Timeline estimator", href: "/tools/timeline-estimator" },
        ]}
      />
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Move-to-Germany timeline estimator</h1>
      <p className="mt-3 text-muted">
        Build a practical planning sequence for your route. Choose your situation to see what to prepare first, what comes next, and which official or guide links to check. This tool is for planning only and does not promise processing or approval times.
      </p>
      <ToolTrustNote />
      <div className="mt-8">
        <TimelineEstimator />
      </div>
      <ToolRelatedGuides slugs={["winter-vs-summer-intake-germany-university-planning","german-embassy-appointment-and-document-checklist-mistakes","after-language-course-next-step","student-to-job-seeker-germany"]} title="Planning guides" />
      <div className="mt-8 rounded-2xl border border-border bg-gray-50 p-5 text-sm text-muted">
        <p className="font-medium text-foreground">Important disclaimer</p>
        <p className="mt-2">
          This is a planning sequence, not a guarantee or legal advice. Visa requirements, appointments, and decisions vary by country, mission, and personal case. Confirm current deadlines and required documents with the responsible German mission, university, employer, host family, or course provider.
        </p>
      </div>
    </div>
  );
}
