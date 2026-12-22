import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer & Affiliate Disclosure",
  description: "Disclaimer and affiliate disclosure for Germany Move Guides.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Breadcrumbs items={[{ label: "Disclaimer" }]} />
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground">Disclaimer &amp; Affiliate Disclosure</h1>
        <div className="prose prose-slate mt-6 max-w-none">
          <p><em>Last updated: 2026-12-15</em></p>
          <h2>General information only (not legal advice)</h2>
          <p>
            The content on {SITE_NAME} is provided for general informational and educational purposes only. It is not legal, immigration, tax, or professional advice. Immigration rules, fees, and processing times change frequently and can vary by embassy and individual circumstances.
          </p>
          <p>
            Always verify information with official sources such as the <a href="https://www.auswaertiges-amt.de/en" target="_blank" rel="noopener noreferrer">German Federal Foreign Office</a>, <a href="https://www.make-it-in-germany.com/en/" target="_blank" rel="noopener noreferrer">Make it in Germany</a>, and your local German embassy or consulate before making decisions or submitting applications.
          </p>
          <h2>No guarantees</h2>
          <p>
            We do not guarantee visa approval, admission, job placement, or any outcome. Use of this site and reliance on its content is at your own risk.
          </p>
          <h2>Affiliate disclosure</h2>
          <p>
            {SITE_NAME} participates in affiliate programs. Some links to products or services (such as language courses, blocked account providers, health insurance, or other relocation services) are affiliate links. If you click these links and make a purchase or sign up, we may earn a commission at no additional cost to you.
          </p>
          <p>
            Some partner links currently use plain fallback URLs until tracked affiliate URLs are approved. The disclosure applies to partner links shown on the site whether or not tracking is active.
          </p>
          <p>
            Affiliate relationships help support the site and keep our guides free. We aim to recommend only services that are relevant and useful for people moving to Germany, but you should always compare options and make your own decision. Affiliate compensation does not change our commitment to accurate, honest information.
          </p>
          <h2>How we choose partner links</h2>
          <ul>
            <li>We prioritize relevance to a real visa/relocation step and clear, verifiable provider information.</li>
            <li>We do not accept payment for guaranteed outcomes, visa approvals, or misleading claims.</li>
            <li>We encourage you to verify current prices, terms, and official acceptance before paying any provider.</li>
          </ul>
          <h2>External links</h2>
          <p>
            This site links to external websites we do not control. We are not responsible for their content, availability, or practices.
          </p>
        </div>
      </div>
    </div>
  );
}
