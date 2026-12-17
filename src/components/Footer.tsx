import Link from "next/link";
import { SITE_NAME, CONTACT_EMAIL } from "@/lib/site";
import { ROUTES } from "@/data/routes";

export function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-semibold text-foreground">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white text-xs font-bold" aria-hidden="true">DE</span>
              <span>{SITE_NAME}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">
              Independent, practical guides for non-EU nationals moving to Germany. We help you pick the right route and take the next step with confidence.
            </p>
            <p className="mt-3 text-sm text-muted">
              Contact: <a className="underline hover:text-foreground" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Routes to Germany</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {ROUTES.map((r) => (
                <li key={r.slug}>
                  <Link href={r.href} className="text-muted hover:text-foreground transition-colors">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Resources</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/guides" className="text-muted hover:text-foreground">All guides</Link></li>
              <li><Link href="/tools/route-quiz" className="text-muted hover:text-foreground">Route quiz</Link></li>
              <li><Link href="/tools/cost-calculator" className="text-muted hover:text-foreground">Cost calculator</Link></li>
              <li><Link href="/tools/blocked-account-checker" className="text-muted hover:text-foreground">Blocked account checker</Link></li>
              <li><Link href="/tools/timeline-estimator" className="text-muted hover:text-foreground">Timeline estimator</Link></li>
              <li><Link href="/checklist" className="text-muted hover:text-foreground">Free checklist</Link></li>
              <li><Link href="/resources" className="text-muted hover:text-foreground">Official resources</Link></li>
              <li><Link href="/glossary" className="text-muted hover:text-foreground">Visa glossary</Link></li>
              <li><Link href="/about" className="text-muted hover:text-foreground">About us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Legal</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/imprint" className="text-muted hover:text-foreground">Imprint</Link></li>
              <li><Link href="/privacy-policy" className="text-muted hover:text-foreground">Privacy policy</Link></li>
              <li><Link href="/disclaimer" className="text-muted hover:text-foreground">Disclaimer &amp; affiliate disclosure</Link></li>
              <li><Link href="/editorial-policy" className="text-muted hover:text-foreground">Editorial policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-xs leading-5 text-muted">
          <p>
            <strong>Disclaimer:</strong> {SITE_NAME} provides general information for educational purposes only and does not constitute legal or immigration advice. Visa rules change frequently — always verify with the{" "}
            <a className="underline hover:text-foreground" href="https://www.auswaertiges-amt.de/en" target="_blank" rel="noopener noreferrer">German Federal Foreign Office</a>{" "}
            or your local German embassy/consulate.
          </p>
          <p className="mt-2">
            <strong>Affiliate disclosure:</strong> Some links on this site are affiliate links. If you use them, we may earn a commission at no extra cost to you. This helps keep our guides free.
          </p>
          <p className="mt-4">© {year} {SITE_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
