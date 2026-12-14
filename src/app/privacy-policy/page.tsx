import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_NAME, CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE_NAME}.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Breadcrumbs items={[{ label: "Privacy policy" }]} />
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground">Privacy Policy</h1>
        <div className="prose prose-slate mt-6 max-w-none">
          <p><em>Last updated: 2026-03-14</em></p>
          <p>
            This Privacy Policy explains how {SITE_NAME} (&quot;we&quot;, &quot;us&quot;) handles information when you visit this website.
          </p>
          <h2>What we collect</h2>
          <ul>
            <li><strong>Information you provide:</strong> If you subscribe to our email list or contact us, we collect your email address and any information you include in your message.</li>
            <li><strong>Usage data:</strong> Like most websites, our hosting/analytics tools may collect basic technical data such as pages visited, device/browser type, approximate location, and referring URLs. This helps us understand what content is useful.</li>
            <li><strong>Cookies:</strong> We and our partners may use cookies or similar technologies for basic site functionality, analytics, and affiliate link tracking.</li>
          </ul>
          <h2>How we use information</h2>
          <ul>
            <li>To send the checklist/newsletter you requested (you can unsubscribe anytime)</li>
            <li>To respond to messages</li>
            <li>To improve our content and site performance</li>
            <li>To track affiliate referrals (so partners can attribute commissions)</li>
          </ul>
          <h2>Affiliate links &amp; third parties</h2>
          <p>
            When you click an affiliate link, the third-party partner may set cookies or collect data according to their own privacy policies. We recommend reviewing the privacy policies of any service you sign up for.
          </p>
          <h2>Email communications</h2>
          <p>
            If you join our mailing list, we will only use your email to send the requested content and occasional updates related to moving to Germany. You can unsubscribe at any time via the link in our emails or by contacting us.
          </p>
          <h2>Your rights</h2>
          <p>
            Depending on your location (including the EU/EEA under GDPR), you may have rights to access, correct, or delete your personal data, and to object to or restrict certain processing. To exercise these rights, contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <h2>Contact</h2>
          <p>
            For privacy questions, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <p className="text-sm text-muted">
            Note: This is a basic template and not legal advice. Before launching with paid traffic or collecting data at scale, have a qualified professional review your privacy and cookie compliance for your specific setup (analytics, email provider, jurisdiction).
          </p>
        </div>
      </div>
    </div>
  );
}
