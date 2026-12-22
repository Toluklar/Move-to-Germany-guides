import Link from "next/link";
import { SITE_URL } from "@/lib/site";

type Item = { label: string; href?: string };

export function Breadcrumbs({ items, tone = "light" }: { items: Item[]; tone?: "light" | "dark" }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
    })),
  };
  const muted = tone === "dark" ? "text-slate-300/80" : "text-muted";
  const link = tone === "dark" ? "hover:text-white hover:underline underline-offset-2" : "hover:text-foreground hover:underline underline-offset-2";
  const current = tone === "dark" ? "text-white" : "text-foreground";
  const sep = tone === "dark" ? "text-white/35" : "text-gray-400";
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${muted}`}>
      <ol className="flex flex-wrap items-center gap-1">
        {all.map((item, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden="true" className={sep}>/</span>}
            {item.href && i < all.length - 1 ? (
              <Link href={item.href} className={link}>{item.label}</Link>
            ) : (
              <span className={current} aria-current={i === all.length - 1 ? "page" : undefined}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
}
