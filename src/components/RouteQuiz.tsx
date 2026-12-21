"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { COUNTRY_OPTIONS, COUNTRY_SOURCES, type ChecklistCountry } from "@/data/checklistSources";

type RouteKey = "studies" | "ausbildung" | "au-pair" | "language-course" | "fsj";

const routes: Record<RouteKey, { title: string; href: string; why: string; next: { label: string; href: string }[] }> = {
  studies: {
    title: "Study in Germany (Student Visa)",
    href: "/routes/studies",
    why: "You prefer an academic degree path and can meet admission + funding requirements.",
    next: [
      { label: "Student visa requirements", href: "/guides/germany-student-visa-requirements" },
      { label: "Blocked account guide", href: "/guides/blocked-account-germany" },
      { label: "Study without IELTS?", href: "/guides/study-in-germany-without-ielts" },
    ],
  },
  ausbildung: {
    title: "Ausbildung (Vocational Training)",
    href: "/routes/ausbildung",
    why: "You want to earn while you train in a practical profession and can reach B1/B2 German.",
    next: [
      { label: "Ausbildung visa requirements", href: "/guides/ausbildung-visa-requirements-2026" },
      { label: "Find an Ausbildung from abroad", href: "/guides/find-ausbildung-in-germany-from-abroad" },
      { label: "Cost of Ausbildung", href: "/guides/cost-of-ausbildung-in-germany" },
    ],
  },
  "au-pair": {
    title: "Au Pair in Germany",
    href: "/routes/au-pair",
    why: "You want a cultural exchange with a host family and a lower-cost way to build German/life in Germany.",
    next: [
      { label: "Au pair visa requirements", href: "/guides/au-pair-visa-requirements-2026" },
      { label: "Au pair to Ausbildung transition", href: "/guides/au-pair-to-ausbildung-transition" },
    ],
  },
  "language-course": {
    title: "German Language Course Visa",
    href: "/routes/language-course",
    why: "Your main goal now is to learn German intensively in Germany before your next step.",
    next: [
      { label: "Language course visa requirements", href: "/guides/german-language-course-visa-requirements" },
      { label: "Best German courses", href: "/guides/best-german-language-courses-online" },
    ],
  },
  fsj: {
    title: "FSJ (Freiwilliges Soziales Jahr)",
    href: "/routes/fsj",
    why: "You want structured voluntary social work in Germany with a confirmed placement and a realistic plan for costs and next steps.",
    next: [
      { label: "FSJ visa requirements", href: "/guides/fsj-visa-requirements-germany" },
      { label: "How to find an FSJ placement", href: "/guides/how-to-find-fsj-placement-germany" },
      { label: "After FSJ: next steps", href: "/guides/fsj-to-ausbildung-or-study-germany" },
    ],
  },
};

type Q = { id: string; text: string; options: { label: string; scores: Partial<Record<RouteKey, number>> }[] };
const questions: Q[] = [
  { id: "goal", text: "What is your main goal?", options: [
    { label: "Get a university degree", scores: { studies: 3 } },
    { label: "Learn a skilled trade and earn a salary", scores: { ausbildung: 3 } },
    { label: "Live with a host family and improve German", scores: { "au-pair": 3 } },
    { label: "Focus on learning German first", scores: { "language-course": 3 } },
    { label: "Do structured voluntary work (FSJ/BFD)", scores: { fsj: 3, "au-pair": 1 } },
  ]},
  { id: "german", text: "Your current German level?", options: [
    { label: "A0–A1 (beginner)", scores: { "language-course": 2, "au-pair": 1 } },
    { label: "A2–B1", scores: { ausbildung: 2, "language-course": 1, "au-pair": 1, fsj: 1 } },
    { label: "B2 or higher", scores: { ausbildung: 2, studies: 2 } },
    { label: "I prefer an English-taught program", scores: { studies: 3 } },
  ]},
  { id: "money", text: "How will you cover living costs?", options: [
    { label: "I need to earn a salary while training", scores: { ausbildung: 3 } },
    { label: "I can show savings/blocked account or sponsor", scores: { studies: 2, "language-course": 2 } },
    { label: "Host family support (au pair) fits me", scores: { "au-pair": 3 } },
    { label: "I can cover basic costs (voluntary service terms vary)", scores: { fsj: 2 } },
    { label: "Not sure yet", scores: { "language-course": 1, ausbildung: 1, fsj: 1 } },
  ]},
  { id: "age", text: "Which describes you best?", options: [
    { label: "I have/plan a school or bachelor degree for university", scores: { studies: 2 } },
    { label: "I want practical work experience, degree not required", scores: { ausbildung: 2 } },
    { label: "I’m 18–26 and want cultural exchange / childcare experience", scores: { "au-pair": 2 } },
    { label: "I want a social voluntary year with a confirmed placement", scores: { fsj: 3 } },
    { label: "I need time to decide my long-term path", scores: { "language-course": 2 } },
  ]},
];

export function RouteQuiz() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [country, setCountry] = useState<ChecklistCountry>("india");
  const [show, setShow] = useState(false);

  const score = useMemo(() => {
    const s: Record<RouteKey, number> = { studies: 0, ausbildung: 0, "au-pair": 0, "language-course": 0, fsj: 0 };
    questions.forEach((q) => {
      const idx = answers[q.id];
      if (idx === undefined) return;
      const opt = q.options[idx];
      (Object.keys(opt.scores) as RouteKey[]).forEach((k) => { s[k] += opt.scores[k] || 0; });
    });
    return s;
  }, [answers]);

  const ranked = (Object.keys(score) as RouteKey[]).sort((a, b) => score[b] - score[a]);
  const top = ranked[0];
  const complete = questions.every((q) => answers[q.id] !== undefined);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-white p-5">
        <label htmlFor="quiz-country" className="text-sm font-medium text-foreground">Where will you apply from?</label>
        <select
          id="quiz-country"
          value={country}
          onChange={(e) => setCountry(e.target.value as ChecklistCountry)}
          className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
        >
          {COUNTRY_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <p className="mt-2 text-xs text-muted">Used to show the right official mission link in your result. Eligibility still depends on official rules.</p>
      </div>

      {questions.map((q, qi) => (
        <fieldset key={q.id} className="rounded-2xl border border-border bg-white p-5">
          <legend className="px-1 text-sm font-semibold text-foreground">{qi + 1}. {q.text}</legend>
          <div className="mt-3 space-y-2">
            {q.options.map((o, oi) => (
              <label key={oi} className="flex cursor-pointer items-start gap-3 rounded-lg border border-transparent px-2 py-2 hover:bg-gray-50">
                <input type="radio" name={q.id} className="mt-1" checked={answers[q.id] === oi} onChange={() => { setAnswers({ ...answers, [q.id]: oi }); setShow(false); }} />
                <span className="text-sm text-muted">{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <button onClick={() => setShow(true)} disabled={!complete} className="rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50">
        See my recommended route
      </button>

      {show && complete && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">Recommended route</p>
          <h2 className="mt-2 text-2xl font-bold text-foreground">{routes[top].title}</h2>
          <p className="mt-2 text-sm text-muted">{routes[top].why}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={routes[top].href} className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white">Open route page</Link>
            {routes[top].next.map((n) => (
              <Link key={n.href} href={n.href} className="rounded-lg border border-border bg-white px-4 py-2 text-sm font-medium text-foreground hover:bg-gray-50">{n.label}</Link>
            ))}
            <Link href="/tools/document-checklist" className="rounded-lg border border-border bg-white px-4 py-2 text-sm font-medium text-foreground hover:bg-gray-50">Build my document checklist</Link>
          </div>
          <p className="mt-4 text-sm">
            <a className="text-brand underline" href={COUNTRY_SOURCES[country].mission.href} target="_blank" rel="noopener noreferrer">
              Official mission / checklist source for {COUNTRY_OPTIONS.find((o) => o.value === country)?.label}
            </a>
          </p>
          <div className="mt-5 border-t border-emerald-200 pt-4 text-xs text-muted">
            <p><strong>Also consider:</strong> {ranked.slice(1).map((k) => routes[k].title).join(" · ")}</p>
            <p className="mt-2">This is a general guide, not legal advice. Verify eligibility with the official German mission.</p>
          </div>
        </div>
      )}
    </div>
  );
}
