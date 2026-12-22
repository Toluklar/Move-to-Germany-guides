import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ToolTrustNote } from "@/components/ToolTrustNote";
import { ToolRelatedGuides } from "@/components/ToolRelatedGuides";
import { DocumentChecklistGenerator } from "@/components/DocumentChecklistGenerator";

export const metadata: Metadata = {
  title: "Document Checklist Generator for Germany Visas",
  description: "Build a planning checklist for your German visa: choose your route, country, and current stage, then verify every item with official sources.",
  alternates: { canonical: "/tools/document-checklist" },
};

export default function DocumentChecklistPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Tools", href: "/tools" }, { label: "Document checklist", href: "/tools/document-checklist" }]} />
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Document checklist generator</h1>
      <p className="mt-3 text-muted">
        Pick your route, country, and stage to get a tailored planning checklist. Use it alongside the exact checklist published by your local German mission — not instead of it.
      </p>
      <ToolTrustNote />
      <div className="mt-8">
        <DocumentChecklistGenerator />
      </div>
      <ToolRelatedGuides slugs={["german-embassy-appointment-and-document-checklist-mistakes","aps-certificate-germany-who-needs-it-and-how-to-verify","how-to-verify-a-german-employer-or-admission-and-avoid-scams","uni-assist-vs-direct-application-germany"]} title="Document guides" />
    </div>
  );
}
