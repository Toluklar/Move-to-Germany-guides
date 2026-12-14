import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_NAME, CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Imprint",
  description: `Imprint / legal notice for ${SITE_NAME}.`,
  alternates: { canonical: "/imprint" },
};

export default function ImprintPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Breadcrumbs items={[{ label: "Imprint" }]} />
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground">Imprint</h1>
        <div className="prose prose-slate mt-6 max-w-none">
          <p>
            <em>This page is a placeholder. Replace the details below with your real operator/business information before publishing (required in some jurisdictions, including Germany if you operate commercially).</em>
          </p>
          <h2>Site operator</h2>
          <p>
            {SITE_NAME}<br />
            [Your full name / company name]<br />
            [Street address]<br />
            [Postal code, city, country]
          </p>
          <h2>Contact</h2>
          <p>
            Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
          <h2>Responsible for content</h2>
          <p>[Name, address as above]</p>
        </div>
      </div>
    </div>
  );
}
