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
          <p><em>Last updated: 2026-12-15</em></p>
          <p>
            This Privacy Policy explains how {SITE_NAME} (&quot;we&quot;, &quot;us&quot;) handles information when you visit this website.
          </p>
          <h2>What we collect</h2>
          <ul>
            <li>
              <strong>Information you provide:</strong> If you subscribe to our email list, your email is submitted either
              through Netlify Forms or, if configured, through our custom newsletter endpoint. We do not store email
              addresses in your browser&apos;s local storage.
            </li>
            <li>
              <strong>Messages:</strong> If you email us, we receive whatever you choose to include in that message.
            </li>
            <li>
              <strong>Technical logs:</strong> Our hosting provider (Netlify) may collect basic server-log data such as IP
              address, browser/user agent, requested page, and timestamp. No analytics script is configured in this site build.
            </li>
            <li>
              <strong>Cookies:</strong> The site code does not set analytics or advertising cookies. Affiliate or partner
              providers may set cookies when you click through to their websites.
            </li>
          </ul>
          <h2>How we use information</h2>
          <ul>
            <li>To respond to the checklist/newsletter request you made</li>
            <li>To reply to messages you send us</li>
            <li>To understand which pages are useful from aggregated or server-log data</li>
            <li>To allow partners to attribute referrals when you click a partner link</li>
          </ul>
          <h2>Email delivery</h2>
          <p>
            With the Netlify Forms fallback, submissions are handled by Netlify and delivered according to the form
            notification settings configured on the Netlify site. If a custom newsletter endpoint is configured, that
            provider handles storage, confirmation and unsubscribe processing. Double opt-in depends on the provider in use.
          </p>
          <h2>Affiliate links &amp; third parties</h2>
          <p>
            When you click a partner link, the third-party provider may set cookies or collect data according to its own
            privacy policy. Some displayed links are plain fallback URLs until tracked affiliate URLs are approved; the
            disclosure still applies to partner links shown on the site. We recommend reviewing the privacy policy of any
            service you sign up for.
          </p>
          <h2>Your rights</h2>
          <p>
            Depending on your location (including the EU/EEA under GDPR), you may have rights to access, correct, or delete your personal data, and to object to or restrict certain processing. To exercise these rights, contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <h2>Changes to this policy</h2>
          <p>
            We update this page when the tools used by the site change. This version reflects the site as built on 15 December 2026.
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
