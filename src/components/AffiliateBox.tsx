import { affiliatesByCategory, type AffiliatePartner } from "@/data/affiliates";

type Props = {
  category: AffiliatePartner["category"];
  title?: string;
  description?: string;
  limit?: number;
};

const categoryTitles: Record<AffiliatePartner["category"], string> = {
  language: "German courses & tutors",
  "blocked-account": "Blocked account (Sperrkonto) providers",
  insurance: "Health insurance for your visa",
  visa: "Visa services",
  housing: "Housing options",
  money: "Money & banking",
};

export function AffiliateBox({ category, title, description, limit }: Props) {
  const items = affiliatesByCategory(category).slice(0, limit ?? 3);
  if (items.length === 0) return null;
  return (
    <aside className="not-prose my-8 rounded-3xl border border-emerald-200/80 bg-emerald-50/60 p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand">Recommended resources</p>
      <h3 className="mt-1 text-lg font-semibold text-foreground">{title || categoryTitles[category]}</h3>
      <p className="mt-1 text-sm text-muted">
        {description || "These services are commonly used by Germany visa applicants. Compare options and pick what fits your situation."}
      </p>
      <div className="mt-5 space-y-4">
        {items.map((p) => (
          <div key={p.name} className="rounded-xl border border-border bg-white p-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-semibold text-foreground">{p.name}</p>
              {p.badge && (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">{p.badge}</span>
              )}
            </div>
            <p className="mt-1 text-sm text-muted">{p.description}</p>
            <a
              href={p.href}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="mt-3 inline-flex items-center rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
            >
              {p.cta} <span className="ml-1" aria-hidden="true">â†—</span>
            </a>
            {p.note && <p className="mt-2 text-xs text-muted">{p.note}</p>}
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-lg border border-emerald-100 bg-white/70 p-3 text-xs text-muted">
        <p><strong>Affiliate disclosure:</strong> Some links are affiliate/partner links. We may earn a commission at no extra cost to you.</p>
        <p className="mt-1"><strong>Why we recommend:</strong> We list services that are commonly relevant for this step. Compare fees, terms, eligibility, and official requirements before you pay. No service can guarantee a visa outcome.</p>
      </div>
    </aside>
  );
}
