import Link from "next/link";
import { SITE_NAME, CONTACT_EMAIL } from "@/lib/site";
import { ROUTES } from "@/data/routes";

export function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-[#dbe4ee] bg-[#f3f7fb] text-[#5f6f82]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5 font-semibold text-[#183153]">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#1f3f66] text-white text-xs font-bold" aria-hidden="true">GM</span>
              <span>{SITE_NAME}</span>
            </div>
            <p className="mt-4 text-sm leading-7">
              Independent, practical guides for non-EU nationals moving to Germany. Clear routes, real next steps, and official sources.
            </p>
            <p className="mt-4 text-sm">
              Contact: <a className="underline decoration-[#9fb2c8] underline-offset-4 hover:text-[#183153]" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#183153]">Routes to Germany</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {ROUTES.map((r) => (
                <li key={r.slug}>
                  <Link href={r.href} className="hover:text-[#183153] transition-colors">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#183153]">Resources</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/guides" className="hover:text-[#183153] transition-colors">All guides</Link></li>
              <li><Link href="/tools/cost-calculator" className="hover:text-[#183153] transition-colors">Cost calculator</Link></li>
              <li><Link href="/tools/blocked-account-checker" className="hover:text-[#183153] transition-colors">Blocked account checker</Link></li>
              <li><Link href="/tools/timeline-estimator" className="hover:text-[#183153] transition-colors">Timeline estimator</Link></li>
              <li><Link href="/checklist" className="hover:text-[#183153] transition-colors">Free checklist</Link></li>
              <li><Link href="/resources" className="hover:text-[#183153] transition-colors">Official resources</Link></li>
              <li><Link href="/glossary" className="hover:text-[#183153] transition-colors">Visa glossary</Link></li>
              <li><Link href="/about" className="hover:text-[#183153] transition-colors">About us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#183153]">Legal</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/imprint" className="hover:text-[#183153] transition-colors">Imprint</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-[#183153] transition-colors">Privacy policy</Link></li>
              <li><Link href="/disclaimer" className="hover:text-[#183153] transition-colors">Disclaimer &amp; affiliate disclosure</Link></li>
              <li><Link href="/editorial-policy" className="hover:text-[#183153] transition-colors">Editorial policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-[#dbe4ee] pt-6 text-xs leading-6 text-[#6b7c8f]">
          <p>
            <strong className="text-[#41546a]">Disclaimer:</strong> {SITE_NAME} provides general information for educational purposes only and does not constitute legal or immigration advice. Visa rules change frequently - always verify with the{" "}
            <a className="underline decoration-[#9fb2c8] underline-offset-4 hover:text-[#183153]" href="https://www.auswaertiges-amt.de/en" target="_blank" rel="noopener noreferrer">German Federal Foreign Office</a>{" "}
            or your local German embassy/consulate.
          </p>
          <p className="mt-2">
            <strong className="text-[#41546a]">Affiliate disclosure:</strong> Some links on this site are affiliate links. If you use them, we may earn a commission at no extra cost to you. This helps keep our guides free.
          </p>
          <p className="mt-4 text-[#7a8a9d]">© {year} {SITE_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
