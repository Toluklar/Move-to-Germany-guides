import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE_NAME}: independent, practical guides for non-EU nationals moving to Germany through studies, Ausbildung, Au pair, or language courses.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Breadcrumbs items={[{ label: "About" }]} />
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">About {SITE_NAME}</h1>
        <div className="prose prose-slate mt-6 max-w-none">
          <p>
            <strong>{SITE_NAME}</strong> is an independent information site that helps non-EU nationals understand their options for moving to Germany — and take the next practical step.
          </p>
          <h2>Why we built this</h2>
          <p>
            Moving to Germany involves real decisions: which visa route fits you, what documents you need, how much money to show, and which services (language schools, blocked accounts, insurance) you can actually trust. Official information is often scattered and hard to translate into a concrete plan.
          </p>
          <p>
            We turn that complexity into clear, step-by-step guides focused on the four most common routes: university studies, Ausbildung (vocational training), Au pair, and German language courses.
          </p>
          <h2>Our editorial standards (E-E-A-T)</h2>
          <ul>
            <li><strong>Accuracy first:</strong> We reference official sources (German Federal Foreign Office, Make it in Germany, embassies) and include “last reviewed” dates on guides.</li>
            <li><strong>Practical focus:</strong> Checklists, timelines, document lists, and cost-planning frameworks — not vague advice or unverified price claims.</li>
            <li><strong>Transparency:</strong> We clearly label affiliate links and never sell “guaranteed visa” promises.</li>
            <li><strong>Corrections:</strong> If you spot an error or an outdated rule, please <Link href="/contact">contact us</Link> so we can fix it.</li>
          </ul>
          <p>
            See our full <Link href="/editorial-policy">Editorial Policy &amp; How We Review</Link>.
          </p>
          <h2>Who reviews the guides</h2>
          <p>
            Guides are currently published under the <strong>Germany Move Guides Editorial Team</strong> byline. Before launch, this should be replaced with a named editor and a short, verifiable bio. We do not claim qualifications or personal immigration experience we cannot document.
          </p>
          <p>
            You can see our latest review focus in the <Link href="/editorial-policy#review-log">review log</Link>.
          </p>
          <h2>How we make money</h2>
          <p>
            Some of our links are affiliate links (for example to language courses, blocked account providers, or insurance). If you sign up through them, we may earn a commission at no extra cost to you. This keeps the guides free. We only recommend services that are relevant to the visa process and we disclose affiliate relationships clearly. See our <Link href="/disclaimer">Disclaimer &amp; Affiliate Disclosure</Link>.
          </p>
          <h2>How we choose partners and recommendations</h2>
          <ul>
            <li><strong>Relevance first:</strong> we only consider services that match a real step in the move-to-Germany process (visa, language, insurance, housing, documents).</li>
            <li><strong>Official verification:</strong> for visa-critical items (like blocked accounts or insurance), we tell you to confirm current acceptance/terms with the provider and your German mission.</li>
            <li><strong>No paid rankings:</strong> affiliate compensation does not buy a &quot;guaranteed&quot; recommendation or a visa outcome. We do not promise approvals.</li>
            <li><strong>Transparency:</strong> partner links are disclosed and marked as sponsored/affiliate where shown. Some links may be plain fallback URLs until tracking is approved.</li>
            <li><strong>Compare before you pay:</strong> we encourage readers to compare fees, cancellation terms, support, and official requirements before choosing any provider.</li>
          </ul>
          <h2>Important disclaimer</h2>
          <p>
            We are not a law firm or immigration authority. Nothing on this site is legal or immigration advice. Always verify requirements with the official authorities before you apply.
          </p>
        </div>
      </div>
    </div>
  );
}
