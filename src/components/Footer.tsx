import Link from "next/link";
import { SITE_NAME, CONTACT_EMAIL } from "@/lib/site";
import { ROUTES } from "@/data/routes";

export function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-border bg-[#f3f7fb] text-muted">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5 font-semibold text-ink">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white text-xs font-bold" aria-hidden="true">GM</span>
              <span>{SITE_NAME}</span>
            </div>
            <p className="mt-4 text-sm leading-7">
              Independent, practical guides for non-EU nationals moving to Germany. Clear routes, real next steps, and official sources.
            </p>
            <p className="mt-4 text-sm">
              Contact: <a className="underline decoration-[#9fb2c8] underline-offset-4 hover:text-ink" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-ink">Routes to Germany</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {ROUTES.map((r) => (
                <li key={r.slug}>
                  <Link href={r.href} className="hover:text-ink transition-colors">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-ink">Resources</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/guides" className="hover:text-ink transition-colors">All guides</Link></li>
              <li><Link href="/tools/cost-calculator" className="hover:text-ink transition-colors">Cost calculator</Link></li>
              <li><Link href="/tools/blocked-account-checker" className="hover:text-ink transition-colors">Blocked account checker</Link></li>
              <li><Link href="/tools/timeline-estimator" className="hover:text-ink transition-colors">Timeline estimator</Link></li>
              <li><Link href="/checklist" className="hover:text-ink transition-colors">Free checklist</Link></li>
              <li><Link href="/resources" className="hover:text-ink transition-colors">Official resources</Link></li>
              <li><Link href="/glossary" className="hover:text-ink transition-colors">Visa glossary</Link></li>
              <li><Link href="/about" className="hover:text-ink transition-colors">About us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-ink">Legal</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/imprint" className="hover:text-ink transition-colors">Imprint</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-ink transition-colors">Privacy policy</Link></li>
              <li><Link href="/disclaimer" className="hover:text-ink transition-colors">Disclaimer &amp; affiliate disclosure</Link></li>
              <li><Link href="/editorial-policy" className="hover:text-ink transition-colors">Editorial policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-xs leading-6 text-muted">
          <p>
            <strong className="text-foreground">Disclaimer:</strong> {SITE_NAME} provides general information for educational purposes only and does not constitute legal or immigration advice. Visa rules change frequently - always verify with the{" "}
            <a className="underline decoration-[#9fb2c8] underline-offset-4 hover:text-ink" href="https://www.auswaertiges-amt.de/en" target="_blank" rel="noopener noreferrer">German Federal Foreign Office</a>{" "}
            or your local German embassy/consulate.
          </p>
          <p className="mt-2">
            <strong className="text-foreground">Affiliate disclosure:</strong> Some links on this site are affiliate links. If you use them, we may earn a commission at no extra cost to you. This helps keep our guides free.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-muted">
            <p>© {year} {SITE_NAME}. All rights reserved.</p>
            <a href="#top" className="inline-flex min-h-11 items-center font-medium text-brand underline underline-offset-2 hover:text-brand-dark">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
