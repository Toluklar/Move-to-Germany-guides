import Link from "next/link";
import { getGuideBySlug } from "@/lib/guides";

export function ToolRelatedGuides({ slugs, title = "Related guides" }: { slugs: string[]; title?: string }) {
  const guides = slugs
    .map((slug) => getGuideBySlug(slug)?.meta)
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  if (guides.length === 0) return null;

  return (
    <section className="mt-10 rounded-2xl border border-border bg-white p-5">
      <h2 className="text-base font-semibold text-foreground">{title}</h2>
      <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
        {guides.map((g) => (
          <li key={g.slug}>
            <Link className="text-muted hover:text-brand hover:underline underline-offset-2" href={`/guides/${g.slug}`}>
              {g.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
