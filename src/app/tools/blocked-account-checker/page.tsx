import type { Metadata } from "next";
import Link from "next/link";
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
    <div className="bg-background">
      <section className="hero-surface relative overflow-hidden text-white">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Tools", href: "/tools" },
              { label: "Blocked account checker", href: "/tools/blocked-account-checker" },
            ]}
          />
          <div className="mt-6 max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-emerald-100 backdrop-blur">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              No guessed amounts
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">Blocked account checker</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200/90">
              Before you open a blocked account or deposit money, confirm what your mission accepts and what the <strong className="text-white">current required amount</strong> is. This tool gives you a verification checklist and official links ? not a guessed number.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#checker" className="inline-flex items-center rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-emerald-950 shadow-lg shadow-emerald-950/20 transition hover:bg-emerald-300">Check what to verify</a>
              <Link href="/guides/blocked-account-vs-other-proof-of-funds-options-by-route" className="inline-flex items-center rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10">Compare proof-of-funds options</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              <span className="flex items-center gap-2"><span className="text-emerald-300" aria-hidden="true">✓</span>Official mission links</span>
              <span className="flex items-center gap-2"><span className="text-emerald-300" aria-hidden="true">✓</span>Route-specific checks</span>
              <span className="flex items-center gap-2"><span className="text-emerald-300" aria-hidden="true">✓</span>Not legal/financial advice</span>
            </div>
          </div>
        </div>
        <div className="glow-line h-px w-full" aria-hidden="true" />
      </section>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <ToolTrustNote />
        <div id="checker" className="mt-8 scroll-mt-24">
          <BlockedAccountChecker />
        </div>

        <ToolRelatedGuides slugs={["blocked-account-vs-other-proof-of-funds-options-by-route","proof-of-financial-resources-germany-visa","blocked-account-vs-sponsorship-germany","blocked-account-germany","best-blocked-account-for-german-visa"]} title="Proof-of-funds guides" />

        <div className="mt-8 rounded-2xl border border-border bg-gray-50 p-5 text-sm text-muted">
          <p className="font-medium text-foreground">Important disclaimer</p>
          <p className="mt-2">
            This checker is for planning only, not legal or financial advice. Accepted proof of funds, required amounts, and document formats vary by visa type, nationality, and mission. Always confirm the current requirement with the responsible German mission and your provider.
          </p>
        </div>
      </div>
    </div>
  );
}
