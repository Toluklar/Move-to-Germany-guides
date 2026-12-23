"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PrintButton } from "@/components/PrintButton";
import {
  COUNTRY_OPTIONS,
  COUNTRY_SOURCES,
  ROUTE_OPTIONS,
  STAGE_OPTIONS,
  type ChecklistCountry,
  type ChecklistRoute,
  type ChecklistStage,
} from "@/data/checklistSources";

const ROUTE_ITEMS: Record<ChecklistRoute, string[]> = {
  studies: [
    "University admission or conditional admission letter",
    "Academic documents and certified translations if requested",
    "Language-test evidence, if your program requires it",
    "Proof of funds / blocked account confirmation, if required",
  ],
  ausbildung: [
    "Signed Ausbildung contract or proof of application to a training place",
    "Training provider details and occupation title",
    "School-leaving and any vocational qualifications",
    "German-language evidence if required for your occupation",
  ],
  "au-pair": [
    "Host-family agreement and host-family documents",
    "Proof of childcare experience or motivation letter, if requested",
    "Age and language requirements evidence, as requested",
    "Insurance and pocket-money arrangements confirmation",
  ],
  "language-course": [
    "Course enrolment and proof of fees paid, if required",
    "Course intensity and duration details",
    "Proof of funds for the course period",
    "Plan for what you will do after the course",
  ],
  "fsj-bfd": [
    "Signed FSJ/BFD placement or volunteer service agreement from a recognized organization",
    "Provider/host organization details (role, location, start/end dates, supervision)",
    "Proof of required insurance and pocket-money/benefit arrangements (as stated in writing)",
    "Language/qualification evidence requested by the provider or mission (verify locally)",
  ],
};

const STAGE_ITEMS: Record<ChecklistStage, string[]> = {
  planning: [
    "Choose a route and read the corresponding route guide",
    "Check basic eligibility: qualifications, age rules, language, and funds",
    "Find your responsible German mission and its current checklist",
  ],
  preparing: [
    "Book language test or exam if needed",
    "Collect passport, photos, CV, and route-specific documents",
    "Arrange approved insurance for the application/travel phase",
    "Ask your mission how to submit and whether an online portal is used",
  ],
  applied: [
    "Track your application status through the official portal/provider",
    "Prepare originals plus simple copies for the appointment",
    "Keep proof of fees paid and appointment confirmation",
    "Plan housing and arrival budget while you wait",
  ],
  arrived: [
    "Secure an address and confirm it can be registered",
    "Complete Anmeldung at the local registration office",
    "Switch to the right German health cover and keep proof",
    "Track residence-permit deadlines and book the Ausländerbehörde appointment early",
  ],
};

const ROUTE_GUIDES: Record<ChecklistRoute, { href: string; label: string }> = {
  studies: { href: "/guides/germany-student-visa-requirements", label: "Student visa requirements" },
  ausbildung: { href: "/guides/ausbildung-visa-requirements-2026", label: "Ausbildung visa requirements" },
  "au-pair": { href: "/guides/au-pair-visa-requirements-2026", label: "Au pair visa requirements" },
  "language-course": { href: "/guides/german-language-course-visa-requirements", label: "Language course visa requirements" },
  "fsj-bfd": { href: "/guides/fsj-bfd-voluntary-service-germany-guide", label: "FSJ/BFD voluntary service guide" },
};

function Item({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 text-sm text-muted">
      <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded border border-gray-300 bg-white text-xs" aria-hidden="true">□</span>
      <span>{children}</span>
    </li>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-2xl border border-border bg-white p-5">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <ul className="mt-3 space-y-2">
        {items.map((item) => <Item key={item}>{item}</Item>)}
      </ul>
    </section>
  );
}

const labelClass = "text-sm font-medium text-foreground";
const selectClass = "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

export function DocumentChecklistGenerator() {
  const [route, setRoute] = useState<ChecklistRoute>("studies");
  const [country, setCountry] = useState<ChecklistCountry>("india");
  const [stage, setStage] = useState<ChecklistStage>("preparing");

  const source = COUNTRY_SOURCES[country];
  const countryItems = useMemo(() => {
    const items: string[] = [];
    if (route === "studies" && source.study) items.push(`Download the official checklist: ${source.study.label}`);
    if (route === "ausbildung" && source.training) items.push(`Download the official checklist: ${source.training.label}`);
    if (route === "language-course" && source.study) items.push(`Check the official studies/language-course page: ${source.study.label}`);
    items.push("Confirm the exact document list, translations, and appointment process with your responsible mission");
    if (source.note) items.push(source.note);
    return items;
  }, [route, source]);

  const links = [source.mission];
  if ((route === "studies" || route === "language-course") && source.study) links.push(source.study);
  if (route === "ausbildung" && source.training) links.push(source.training);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-white p-6">
        <h2 className="text-lg font-semibold text-foreground">Your setup</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className={labelClass}>Route</span>
            <select className={selectClass} value={route} onChange={(e) => setRoute(e.target.value as ChecklistRoute)}>
              {ROUTE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Country of application</span>
            <select className={selectClass} value={country} onChange={(e) => setCountry(e.target.value as ChecklistCountry)}>
              {COUNTRY_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Where are you now?</span>
            <select className={selectClass} value={stage} onChange={(e) => setStage(e.target.value as ChecklistStage)}>
              {STAGE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-4"><PrintButton label="Print this checklist" /></div>
      </div>

      <div className="space-y-4">
        <Section title="Start here" items={["Read your route guide", "Open the official mission checklist before you collect documents", "Keep originals and simple copies separate"]} />
        <Section title={`Route checklist: ${ROUTE_OPTIONS.find((o) => o.value === route)?.label}`} items={ROUTE_ITEMS[route]} />
        <Section title={`${COUNTRY_OPTIONS.find((o) => o.value === country)?.label}: official-list reminders`} items={countryItems} />
        <Section title={`Stage: ${STAGE_OPTIONS.find((o) => o.value === stage)?.label}`} items={STAGE_ITEMS[stage]} />
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
        <h2 className="text-lg font-semibold text-foreground">Official sources to verify</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <a className="text-brand underline" href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
            </li>
          ))}
          <li><Link className="text-brand underline" href={ROUTE_GUIDES[route].href}>{ROUTE_GUIDES[route].label} on this site</Link></li>
          <li><Link className="text-brand underline" href="/guides/first-30-days-in-germany-checklist">First 30 days in Germany checklist</Link></li>
        </ul>
      </div>

      <p className="text-xs text-muted">
        This generator is a planning aid, not a legal checklist and not a guarantee of acceptance. Your local German mission’s current checklist is the source of truth. Requirements, fees, and processing steps can change.
      </p>
    </div>
  );
}
