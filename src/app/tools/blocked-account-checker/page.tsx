import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ToolTrustNote } from "@/components/ToolTrustNote";
import { ToolRelatedGuides } from "@/components/ToolRelatedGuides";
import { BlockedAccountChecker } from "@/components/BlockedAccountChecker";

export const metadata: Metadata = {
  title: "Blocked Account Checker for German Visa",
  description:
    "A planning checker that tells you what to verify for a German blocked account or other proof of funds. No guessed amounts — official sources only.",
  alternates: { canonical: "/tools/blocked-account-checker" },
};

export default function BlockedAccountCheckerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs
        items={[
          { label: "Tools", href: "/tools" },
          { label: "Blocked account checker", href: "/tools/blocked-account-checker" },
        ]}
      />
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Blocked account checker</h1>
      <p className="mt-3 text-muted">
        Use this tool to confirm what to check before you open a blocked account or submit another proof of funds. It does not guess the current required amount. Your local German mission&apos;s checklist is the source of truth.
      </p>
      <ToolTrustNote />
      <div className="mt-8">
        <BlockedAccountChecker />
      </div>
      <ToolRelatedGuides slugs={["blocked-account-vs-other-proof-of-funds-options-by-route","proof-of-financial-resources-germany-visa","blocked-account-vs-sponsorship-germany","blocked-account-germany"]} title="Proof-of-funds guides" />
      <div className="mt-8 rounded-2xl border border-border bg-gray-50 p-5 text-sm text-muted">
        <p className="font-medium text-foreground">Important disclaimer</p>
        <p className="mt-2">
          This checker is for planning only, not legal or financial advice. Accepted proof of funds, required amounts, and document formats vary by visa type, nationality, and mission. Always confirm the current requirement with the responsible German mission and your provider.
        </p>
      </div>
    </div>
  );
}
