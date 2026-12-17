import Link from "next/link";
import { SITE_NAME, CONTACT_EMAIL } from "@/lib/site";
import { ROUTES } from "@/data/routes";

export function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-white/10 bg-[#0f1a16] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5 font-semibold text-white">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-emerald-950 text-xs font-bold" aria-hidden="true">DE</span>
              <span>{SITE_NAME}</span>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Independent, practical guides for non-EU nationals moving to Germany. Clear routes, real next steps, and official sources.
            </p>
            <p className="mt-4 text-sm text-slate-300">
              Contact: <a className="underline decoration-white/30 underline-offset-4 hover:text-white" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Routes to Germany</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {ROUTES.map((r) => (
                <li key={r.slug}>
                  <Link href={r.href} className="text-slate-300 hover:text-white transition-colors">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Resources</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/guides" className="text-slate-300 hover:text-white transition-colors">All guides</Link></li>
              <li><Link href="/tools/route-quiz" className="text-slate-300 hover:text-white transition-colors">Route quiz</Link></li>
              <li><Link href="/tools/cost-calculator" className="text-slate-300 hover:text-white transition-colors">Cost calculator</Link></li>
              <li><Link href="/tools/blocked-account-checker" className="text-slate-300 hover:text-white transition-colors">Blocked account checker</Link></li>
              <li><Link href="/tools/timeline-estimator" className="text-slate-300 hover:text-white transition-colors">Timeline estimator</Link></li>
              <li><Link href="/checklist" className="text-slate-300 hover:text-white transition-colors">Free checklist</Link></li>
              <li><Link href="/resources" className="text-slate-300 hover:text-white transition-colors">Official resources</Link></li>
              <li><Link href="/glossary" className="text-slate-300 hover:text-white transition-colors">Visa glossary</Link></li>
              <li><Link href="/about" className="text-slate-300 hover:text-white transition-colors">About us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Legal</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/imprint" className="text-slate-300 hover:text-white transition-colors">Imprint</Link></li>
              <li><Link href="/privacy-policy" className="text-slate-300 hover:text-white transition-colors">Privacy policy</Link></li>
              <li><Link href="/disclaimer" className="text-slate-300 hover:text-white transition-colors">Disclaimer &amp; affiliate disclosure</Link></li>
              <li><Link href="/editorial-policy" className="text-slate-300 hover:text-white transition-colors">Editorial policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-slate-400">
          <p>
            <strong>Disclaimer:</strong> {SITE_NAME} provides general information for educational purposes only and does not constitute legal or immigration advice. Visa rules change frequently — always verify with the{" "}
            <a className="underline decoration-white/30 underline-offset-4 hover:text-white" href="https://www.auswaertiges-amt.de/en" target="_blank" rel="noopener noreferrer">German Federal Foreign Office</a>{" "}
            or your local German embassy/consulate.
          </p>
          <p className="mt-2">
            <strong>Affiliate disclosure:</strong> Some links on this site are affiliate links. If you use them, we may earn a commission at no extra cost to you. This helps keep our guides free.
          </p>
          <p className="mt-4 text-slate-500">© {year} {SITE_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
