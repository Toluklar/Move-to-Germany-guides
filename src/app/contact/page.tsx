import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Germany Move Guides with questions, corrections, or partnership inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Breadcrumbs items={[{ label: "Contact" }]} />
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground">Contact</h1>
        <div className="prose prose-slate mt-6 max-w-none">
          <p>Have a question, spotted an outdated rule, or want to suggest a guide topic? We’d love to hear from you.</p>
          <p>
            <strong>Email:</strong> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
          <h2>What we can help with</h2>
          <ul>
            <li>Corrections or updates to our guides (please include the page URL and a source)</li>
            <li>Suggestions for new guides or tools</li>
            <li>Partnership/affiliate inquiries relevant to moving to Germany</li>
          </ul>
          <h2>What we can’t do</h2>
          <p>
            We cannot provide personal legal or immigration advice, review individual cases, or guarantee visa outcomes. For case-specific advice, contact your local German embassy/consulate or a qualified immigration lawyer.
          </p>
        </div>
      </div>
    </div>
  );
}
