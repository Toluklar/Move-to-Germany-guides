import Link from "next/link";
import { SITE_NAME } from "@/lib/site";
import { ROUTES } from "@/data/routes";

const nav = [
  { href: "/routes/studies", label: "Studies" },
  { href: "/routes/ausbildung", label: "Ausbildung" },
  { href: "/routes/au-pair", label: "Au Pair" },
  { href: "/routes/language-course", label: "Language Course" },
  { href: "/routes/fsj", label: "FSJ" },
  { href: "/guides", label: "Guides" },
  { href: "/tools", label: "Tools" },
  { href: "/glossary", label: "Glossary" },
  { href: "/about", label: "About" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/75">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5 font-semibold tracking-tight text-foreground">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0f2a22] text-white text-sm font-bold shadow-sm ring-1 ring-emerald-900/10 transition group-hover:bg-brand" aria-hidden="true">
            DE
          </span>
          <span className="text-base sm:text-lg">{SITE_NAME}</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/#routes"
            className="hidden sm:inline-flex items-center rounded-xl bg-[#0f2a22] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand"
          >
            Find your route
          </Link>
          <details className="relative md:hidden">
            <summary className="list-none cursor-pointer rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-gray-50">
              Menu
            </summary>
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-border bg-white p-2 shadow-lg">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-gray-50"
                >
                  {item.label}
                </Link>
              ))}
              <div className="my-2 border-t border-border" />
              <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted">Routes</p>
              {ROUTES.map((r) => (
                <Link key={r.slug} href={r.href} className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-gray-50">
                  {r.icon} {r.shortTitle}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
