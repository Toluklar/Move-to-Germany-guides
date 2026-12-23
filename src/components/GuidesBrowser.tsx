"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { GuideFrontmatter } from "@/lib/guides";

type RouteFilter = "all" | "studies" | "ausbildung" | "au-pair" | "language-course" | "fsj-bfd" | "general";
type TopicFilter = "all" | "visas" | "money" | "housing" | "documents" | "language" | "arrival" | "next steps" | "professions";

const ROUTE_OPTIONS: { value: RouteFilter; label: string }[] = [
  { value: "all", label: "All routes" },
  { value: "studies", label: "Studies" },
  { value: "ausbildung", label: "Ausbildung" },
  { value: "au-pair", label: "Au pair" },
  { value: "language-course", label: "Language course" },
  { value: "fsj-bfd", label: "FSJ / BFD" },
  { value: "general", label: "General" },
];

const TOPIC_OPTIONS: { value: TopicFilter; label: string }[] = [
  { value: "all", label: "All topics" },
  { value: "visas", label: "Visas" },
  { value: "money", label: "Money & funding" },
  { value: "housing", label: "Housing" },
  { value: "documents", label: "Documents" },
  { value: "language", label: "Language" },
  { value: "arrival", label: "Arrival" },
  { value: "next steps", label: "Next steps" },
  { value: "professions", label: "Professions" },
];

const TOPIC_RULES: { topic: Exclude<TopicFilter, "all">; keywords: string[] }[] = [
  { topic: "visas", keywords: ["visa", "job-seeker", "residence-permit"] },
  {
    topic: "money",
    keywords: ["cost", "blocked-account", "bank-account", "salary", "funding", "scholarship", "sponsorship", "proof-of-financial", "proof-of-funds", "finanz", "stipend", "grant", "work-to-fund", "schufa"],
  },
  { topic: "housing", keywords: ["housing", "accommodation", "rent", "wg", "dorm", "flat", "studentenwohnheim", "warm-miete", "kaltmiete"] },
  {
    topic: "documents",
    keywords: ["document", "checklist", "blocked-account", "health-insurance", "insurance", "recognition", "anmeldung", "ielts", "qualifications", "proof-of-financial", "sponsorship", "scholarship", "aps-certificate", "embassy", "verify", "scams"],
  },
  { topic: "language", keywords: ["language", "german-course", "learn-german", "ielts"] },
  {
    topic: "arrival",
    keywords: ["first-30-days", "anmeldung", "arrival", "bank-account", "phone-and-transport", "switching-health-insurance", "settle", "schufa", "sim-basics"],
  },
  {
    topic: "next steps",
    keywords: ["after-", "transition", "next-step", "job-seeker", "skilled-worker", "to-ausbildung", "to-skilled-worker", "to-job-seeker", "winter-vs-summer", "intake"],
  },
  {
    topic: "professions",
    keywords: ["ausbildung-in-nursing", "ausbildung-in-it", "ausbildung-in-hospitality", "ausbildung-in-logistics", "ausbildung-in-mechatronics", "ausbildung-in-electrical", "ausbildung-in-culinary", "ausbildung-in-automotive", "ausbildung-in-retail", "ausbildung-in-warehouse", "ausbildung-in-dental", "ausbildung-in-hotel-specialist", "ausbildung-in-baker", "ausbildung-in-construction"],
  },
];

function topicsForGuide(guide: GuideFrontmatter): Exclude<TopicFilter, "all">[] {
  const haystack = `${guide.slug} ${guide.title}`.toLowerCase();
  const matched = TOPIC_RULES.filter((rule) =>
    rule.keywords.some((keyword) => haystack.includes(keyword))
  ).map((rule) => rule.topic);
  return Array.from(new Set(matched));
}

const routeLabels: Record<string, string> = {
  studies: "Studies",
  ausbildung: "Ausbildung",
  "au-pair": "Au pair",
  "language-course": "Language course",
  "fsj-bfd": "FSJ / BFD",
  general: "General",
};

function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={[
                "inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:min-h-0 sm:px-3 sm:py-1.5",
                active
                  ? "border-brand bg-brand text-white"
                  : "border-border bg-white text-muted hover:border-brand/40 hover:text-foreground",
              ].join(" ")}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function GuidesBrowser({ guides }: { guides: GuideFrontmatter[] }) {
  const [route, setRoute] = useState<RouteFilter>("all");
  const [topic, setTopic] = useState<TopicFilter>("all");
  const [query, setQuery] = useState("");

  const guidesWithTopics = useMemo(
    () => guides.map((guide) => ({ guide, topics: topicsForGuide(guide) })),
    [guides]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guidesWithTopics.filter(({ guide, topics }) => {
      const routeMatch = route === "all" || guide.route === route;
      const topicMatch = topic === "all" || topics.includes(topic);
      const searchMatch =
        q.length === 0 ||
        `${guide.title} ${guide.description} ${guide.slug} ${(guide.keywords || []).join(" ")}`
          .toLowerCase()
          .includes(q);
      return routeMatch && topicMatch && searchMatch;
    });
  }, [guidesWithTopics, route, topic, query]);

  const hasFilters = route !== "all" || topic !== "all" || query.trim().length > 0;
  const resultLabel = filtered.length === 1 ? "guide" : "guides";

  return (
    <div className="mt-8">
      <div className="rounded-2xl border border-border bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-foreground">Find a guide</h2>
            <p className="mt-1 text-sm text-muted">
              Search by keyword or filter by route and topic.
            </p>
          </div>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setRoute("all");
                setTopic("all");
                setQuery("");
              }}
              className="text-sm font-medium text-brand underline underline-offset-2 hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 rounded"
            >
              Clear filters
            </button>
          )}
        </div>
        <div className="mt-5">
          <label htmlFor="guide-search" className="text-xs font-semibold uppercase tracking-wide text-muted">
            Search guides
          </label>
          <div className="relative mt-2">
            <input
              id="guide-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search e.g. blocked account, APS, Anmeldung, nursing..."
              className="w-full rounded-xl border border-border bg-background px-4 py-3 pr-10 text-sm text-foreground placeholder:text-muted/80 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-2 text-lg leading-none text-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                ×
              </button>
            )}
          </div>
        </div>
        <div className="mt-5 space-y-5">
          <FilterGroup label="Route" options={ROUTE_OPTIONS} value={route} onChange={setRoute} />
          <FilterGroup label="Topic" options={TOPIC_OPTIONS} value={topic} onChange={setTopic} />
        </div>
        <p className="mt-5 text-sm text-muted" aria-live="polite">
          Showing <span className="font-medium text-foreground">{filtered.length}</span> {resultLabel}
          {hasFilters ? " for the selected search/filters." : "."}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-border bg-white p-8 text-center">
          <h2 className="text-lg font-semibold text-foreground">No guides match these filters</h2>
          <p className="mt-2 text-sm text-muted">
            Try a different search term, route, or topic.
          </p>
          <button
            type="button"
            onClick={() => {
              setRoute("all");
              setTopic("all");
              setQuery("");
            }}
            className="mt-4 inline-flex items-center rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map(({ guide }) => (
            <article key={guide.slug} className="flex flex-col rounded-2xl border border-border bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                {routeLabels[guide.route] || guide.route}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-foreground">
                <Link href={`/guides/${guide.slug}`} className="hover:text-brand hover:underline underline-offset-2">
                  {guide.title}
                </Link>
              </h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">{guide.description}</p>
              <div className="mt-4 flex items-center gap-3 text-xs text-muted">
                <span>Last reviewed {guide.lastReviewed}</span>
                <span aria-hidden="true">·</span>
                <span>{guide.readingTime}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
