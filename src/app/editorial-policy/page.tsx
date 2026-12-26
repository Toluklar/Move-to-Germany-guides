import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Editorial Policy & How We Review",
  description:
    "How Germany Move Guides researches, reviews, and updates visa and relocation information for non-EU nationals moving to Germany.",
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Editorial policy", href: "/editorial-policy" }]} />
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Editorial Policy &amp; How We Review</h1>
      <p className="mt-4 text-muted">
        Germany Move Guides publishes practical information for non-EU nationals planning to move to Germany. Immigration
        rules affect real lives, so accuracy and clarity matter more than speed or clicks.
      </p>

      <div className="mt-8 space-y-8 text-sm leading-7 text-muted">
        <section>
          <h2 className="text-xl font-semibold text-foreground">Our principles</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li><strong>Accuracy over speed.</strong> We prefer a hedged, verifiable answer over a confident but wrong one.</li>
            <li><strong>Official sources first.</strong> We check requirements against official sources (German Federal Foreign Office, Make it in Germany, embassies/consulates, anabin, Digital Consular Services Portal).</li>
            <li><strong>No guarantees.</strong> We never promise visa approval, jobs, or outcomes.</li>
            <li><strong>Clear dates.</strong> Guides show published/updated/last-reviewed dates so you know how fresh the information is.</li>
            <li><strong>Plain language.</strong> We explain terms like Sperrkonto, Anmeldung, Verpflichtungserklärung, and Ausländerbehörde.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">How we create and review guides</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            <li><strong>Research:</strong> we map the question, required documents, process, costs, and common mistakes.</li>
            <li><strong>Verify:</strong> we cross-check against official sources and note where rules vary by embassy/country.</li>
            <li><strong>Hedge where needed:</strong> when amounts/rules change (e.g. blocked account amount, fees, processing times), we tell you how to confirm the current number instead of guessing.</li>
            <li><strong>Review date:</strong> we set a “Last reviewed” date on each guide.</li>
            <li><strong>Updates:</strong> we update guides when rules change or when we find an error.</li>
          </ol>
        </section>

        <section id="review-log">
          <h2 className="text-xl font-semibold text-foreground">Review log</h2>
          <p className="mt-2">
            Recent review focus. This is a high-level log, not a claim that every page was rechecked on each date.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>15 Dec 2026 — Cost-of-living cluster:</strong> checked DAAD finances and renting guidance; kept the
              cost-of-living guides free of unsupported city rent averages; replaced generic ranges in older cost and
              comparison guides with verification guidance.
            </li>
            <li>
              <strong>15 Dec 2026 — Accuracy cleanup:</strong> removed hardcoded salary, duration and occupation-count
              claims from route cards and comparison guides; retained one mission-attributed income figure only where the
              source is named and a verification note is shown.
            </li>
            <li>
              <strong>15 Dec 2026 — Trust and data copy:</strong> aligned privacy and disclaimer wording with the current
              Netlify Forms fallback and optional custom newsletter endpoint; added a launch-inputs checklist and a site icon.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">Editorial identity</h2>
          <p className="mt-2">
            Current byline: Germany Move Guides Editorial Team. A named editor, short bio and review contact should be added
            before launch. We will not publish unverified credentials or present this site as legal or immigration advice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">Corrections</h2>
          <p className="mt-2">
            If you spot an error or an outdated rule, please contact us at{" "}
            <a className="underline hover:text-foreground" href="mailto:hello@germanymoveguides.com">hello@germanymoveguides.com</a>{" "}
            with the page URL and the official source. We review correction requests and update the page when confirmed.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">Affiliate links &amp; independence</h2>
          <p className="mt-2">
            Some pages contain affiliate links (e.g. language courses, blocked accounts, insurance). If you use them, we may earn a commission at no extra cost to you.
            This does not change our requirement to be accurate. We only recommend services that are relevant to the step you are taking and we label affiliate links as sponsored.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li><strong>Relevance:</strong> partners must map to a real relocation step (visa, language, insurance, housing, documents).</li>
            <li><strong>No guarantees:</strong> we do not accept or publish &quot;guaranteed visa/admission/job&quot; claims.</li>
            <li><strong>Verify before paying:</strong> we direct readers to confirm current prices, terms, and official acceptance with the provider and the responsible German mission.</li>
            <li><strong>Transparency:</strong> disclosures appear on-page and in our Disclaimer; some links may be plain fallback URLs until tracked programs are approved.</li>
          </ul>
        </section>

        <section className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
          <p><strong>Important:</strong> We are not a law firm or immigration authority. Always confirm decisions with the German embassy/consulate responsible for you or a qualified legal professional.</p>
        </section>
      </div>
    </div>
  );
}
