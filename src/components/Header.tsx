import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

const nav = [
  { href: "/#routes", label: "Routes" },
  { href: "/guides", label: "Guides" },
  { href: "/tools", label: "Tools" },
  { href: "/glossary", label: "Glossary" },
  { href: "/about", label: "About" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight text-foreground">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-sm font-bold text-white shadow-sm" aria-hidden="true">
            GM
          </span>
          <span className="text-[17px]">{SITE_NAME}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#routes"
            className="hidden sm:inline-flex items-center rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark"
          >
            Find your route
          </Link>
          <details className="relative md:hidden">
            <summary className="list-none cursor-pointer rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-background">
              Menu
            </summary>
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-border bg-white p-2 shadow-lg">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-background"
                >
                  {item.label}
                </Link>
              ))}
              <div className="my-2 border-t border-border" />
              <Link href="/#routes" className="block rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white">
                Find your route
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
