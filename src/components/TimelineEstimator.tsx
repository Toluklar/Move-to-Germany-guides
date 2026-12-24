"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { COUNTRY_OPTIONS, COUNTRY_SOURCES, type ChecklistCountry } from "@/data/checklistSources";

type RouteKey = "studies" | "ausbildung" | "au-pair" | "language-course" | "fsj-bfd";
type GermanLevel = "none-a1" | "a2" | "b1" | "b2-plus" | "unsure";
type TargetStart = "within-3-months" | "within-6-months" | "next-year";

type ActionItem = { label: string; href?: string; external?: boolean };

const routeLabels: Record<RouteKey, string> = {
  studies: "University studies (student visa)",
  ausbildung: "Ausbildung (vocational training)",
  "au-pair": "Au pair",
  "language-course": "German language course",
  "fsj-bfd": "FSJ / BFD voluntary service",
};

const targetLabels: Record<TargetStart, string> = {
  "within-3-months": "Within the next 3 months",
  "within-6-months": "Within the next 6 months",
  "next-year": "Next year or later",
};

const levelLabels: Record<GermanLevel, string> = {
  "none-a1": "None to A1 (beginner)",
  a2: "A2",
  b1: "B1",
  "b2-plus": "B2 or higher",
  unsure: "Not sure yet",
};

function buildPlan(route: RouteKey, level: GermanLevel, target: TargetStart, country: ChecklistCountry) {
  const mission = COUNTRY_SOURCES[country].mission;
  const countryLabel = COUNTRY_OPTIONS.find((o) => o.value === country)?.label ?? "your country";

  const targetNote: ActionItem =
    target === "within-3-months"
      ? { label: `Your target is "${targetLabels[target]}". This is a tight planning window: focus on items you can control now and confirm every deadline directly with the responsible office.` }
      : target === "within-6-months"
        ? { label: `Your target is "${targetLabels[target]}". Use the extra planning time to complete language and document steps before booking fixed travel or housing.` }
        : { label: `Your target is "${targetLabels[target]}". Use this time to build language skills, collect documents early, and re-check official requirements closer to your application.` };

  const languageAction: ActionItem = (() => {
    if (route === "studies") {
      if (level === "b2-plus") return { label: "Confirm whether your program requires German, English, or both, and keep proof of the required level ready.", href: "/guides/germany-student-visa-requirements" };
      return { label: "Check the language level required by your program and plan language learning early. Do not assume an English-taught option means no German is needed.", href: "/guides/study-in-germany-without-ielts" };
    }
    if (route === "ausbildung") {
      if (level === "b1" || level === "b2-plus") return { label: "Confirm the German level your employer and mission expect (often B1 or higher) and keep your certificate/proof ready.", href: "/guides/ausbildung-visa-requirements-2026" };
      return { label: "Start structured German learning as early as possible. Many Ausbildung employers and missions expect at least B1; confirm the exact level for your case.", href: "/guides/best-german-language-courses-online" };
    }
    if (route === "au-pair") {
      return { label: "Build basic German (commonly at least A1) and confirm the level your host family and mission expect.", href: "/guides/au-pair-visa-requirements-2026" };
    }
    if (route === "language-course") {
      return { label: "Choose a course level that matches your current skills and confirm the provider's placement and attendance rules.", href: "/guides/best-german-language-courses-online" };
    }
    // fsj-bfd
    return { label: "Confirm the German level expected by your FSJ/BFD placement and mission. Many roles need practical basic German; improve it early and get expectations in writing.", href: "/guides/fsj-bfd-voluntary-service-germany-guide" };
  })();

  const routeResearch: ActionItem[] = {
    studies: [
      { label: "Confirm the student-visa route and admission requirements for your program.", href: "/guides/germany-student-visa-requirements" },
      { label: "Check whether your qualification needs recognition or university-specific evaluation.", href: "/guides/recognition-of-qualifications-in-germany" },
    ],
    ausbildung: [
      { label: "Understand the Ausbildung visa route and what counts as a valid training contract.", href: "/guides/ausbildung-visa-requirements-2026" },
      { label: "Check recognition or equivalence questions for your school/vocational background early.", href: "/guides/recognition-of-qualifications-in-germany" },
    ],
    "au-pair": [
      { label: "Review the au pair route, age/host-family rules, and what the mission requires.", href: "/guides/au-pair-visa-requirements-2026" },
      { label: "Decide whether au pair is a short cultural exchange step or part of a longer plan.", href: "/routes/au-pair" },
    ],
    "language-course": [
      { label: "Review the language-course visa route and the limits/conditions that apply.", href: "/guides/german-language-course-visa-requirements" },
      { label: "Plan what comes after the course so your next step is realistic.", href: "/guides/after-language-course-next-step" },
    ],
    "fsj-bfd": [
      { label: "Understand FSJ/BFD basics and confirm it is a voluntary service (not regular employment).", href: "/guides/fsj-bfd-voluntary-service-germany-guide" },
      { label: "Check your local mission's voluntary-service checklist and the provider's eligibility rules before applying.", href: mission.href, external: true },
    ],
  }[route];

  const routeCommitment: ActionItem[] = {
    studies: [
      { label: "Secure an admission/offer (or conditional admission, if applicable) from a recognized institution.", href: "/guides/germany-student-visa-requirements" },
      { label: "Collect acceptance, enrollment, and program details in the format your mission requests.", href: "/tools/document-checklist" },
    ],
    ausbildung: [
      { label: "Secure a suitable Ausbildung contract or training offer and review it carefully before signing.", href: "/guides/find-ausbildung-in-germany-from-abroad" },
      { label: "Confirm contract details (start, role, location) match what you will present in your application.", href: "/guides/ausbildung-visa-requirements-2026" },
    ],
    "au-pair": [
      { label: "Confirm a host family arrangement that meets official au pair conditions.", href: "/guides/au-pair-visa-requirements-2026" },
      { label: "Keep a written agreement/contract and supporting details ready for the mission.", href: "/tools/document-checklist" },
    ],
    "language-course": [
      { label: "Book an intensive course that meets visa requirements and keep the confirmation/invoice.", href: "/guides/german-language-course-visa-requirements" },
      { label: "Check attendance, weekly hours, and payment terms directly with the provider.", href: "/guides/best-german-language-courses-online" },
    ],
    "fsj-bfd": [
      { label: "Secure a written FSJ/BFD placement agreement with role, dates, supervision, and benefit details.", href: "/guides/fsj-bfd-voluntary-service-germany-guide" },
      { label: "Keep provider contact details and contract copies ready for the visa application.", href: "/tools/document-checklist" },
    ],
  }[route];

  const proofAction: ActionItem[] = {
    studies: [
      { label: "Plan your proof of funds early. If a blocked account is used, confirm the current requirement with your mission/provider.", href: "/guides/blocked-account-germany" },
      { label: "Arrange health insurance that is valid for the visa/application stage you are in.", href: "/guides/health-insurance-for-german-visa" },
    ],
    ausbildung: [
      { label: "Confirm which financial proof is needed for your case (salary/contract, blocked account, or other accepted proof). Do not assume a fixed amount.", href: "/guides/blocked-account-germany" },
      { label: "Arrange health insurance appropriate for your entry and training start.", href: "/guides/health-insurance-for-german-visa" },
    ],
    "au-pair": [
      { label: "Confirm insurance, pocket money, and any cost responsibilities with the host family and mission.", href: "/guides/au-pair-visa-requirements-2026" },
      { label: "Prepare proof of funds/coverage only as required by your mission's checklist.", href: "/tools/document-checklist" },
    ],
    "language-course": [
      { label: "Plan proof of funds and course payment evidence. Confirm the current requirement with your mission/provider; do not rely on old figures.", href: "/guides/blocked-account-germany" },
      { label: "Arrange health insurance that covers your planned stay and visa application needs.", href: "/guides/health-insurance-for-german-visa" },
    ],
    "fsj-bfd": [
      { label: "Confirm insurance, pocket money/benefits, and any costs you must cover yourself (travel, housing gap, first month).", href: "/guides/fsj-bfd-voluntary-service-germany-guide" },
      { label: "If the mission requires proof of funds, use the mission checklist as the source of truth.", href: "/tools/blocked-account-checker" },
    ],
  }[route];

  const afterArrival: ActionItem[] = {
    studies: [
      { label: "Register your address (Anmeldung) after moving into housing.", href: "/guides/anmeldung-germany-step-by-step" },
      { label: "Handle your first 30 days tasks and keep your enrollment/residence documents organized.", href: "/guides/first-30-days-in-germany-checklist" },
    ],
    ausbildung: [
      { label: "Register your address (Anmeldung) and follow local onboarding steps.", href: "/guides/anmeldung-germany-step-by-step" },
      { label: "Use the first-30-days checklist to settle in and prepare for training start.", href: "/guides/first-30-days-in-germany-checklist" },
    ],
    "au-pair": [
      { label: "Register your address (Anmeldung) after arrival.", href: "/guides/anmeldung-germany-step-by-step" },
      { label: "Complete your first 30 days admin tasks and keep insurance/contract documents accessible.", href: "/guides/first-30-days-in-germany-checklist" },
    ],
    "language-course": [
      { label: "Register your address (Anmeldung) after moving into housing.", href: "/guides/anmeldung-germany-step-by-step" },
      { label: "Use the first-30-days checklist and prepare your next immigration/education step early.", href: "/guides/first-30-days-in-germany-checklist" },
    ],
    "fsj-bfd": [
      { label: "Register your address (Anmeldung) and complete local onboarding/insurance steps.", href: "/guides/anmeldung-germany-step-by-step" },
      { label: "Keep your service agreement and residence documents organized for any next-step application.", href: "/guides/first-30-days-in-germany-checklist" },
    ],
  }[route];

  const nextSteps: ActionItem[] = {
    studies: [
      { label: "If you plan to work after graduation, learn the student-to-job-seeker pathway early.", href: "/guides/student-to-job-seeker-germany" },
      { label: "Keep copies of key documents and track official deadlines from your university and local authority.", href: "/tools/document-checklist" },
    ],
    ausbildung: [
      { label: "Understand the Ausbildung-to-skilled-worker pathway before your training ends.", href: "/guides/ausbildung-to-skilled-worker-germany" },
      { label: "Keep your contract, payslips, and certificates organized for future applications.", href: "/tools/document-checklist" },
    ],
    "au-pair": [
      { label: "If you want to stay longer, research your next route and requirements well before your au pair stay ends.", href: "/guides/au-pair-to-ausbildung-transition" },
      { label: "Use the document checklist to track records you may need for a follow-up application.", href: "/tools/document-checklist" },
    ],
    "language-course": [
      { label: "Before your course ends, confirm which next step you qualify for and what documents it requires.", href: "/guides/after-language-course-next-step" },
      { label: "If studies may be next, review student requirements early; if work/training is next, review that route's rules.", href: "/guides" },
    ],
    "fsj-bfd": [
      { label: "If you want to move to Ausbildung, start applications early and confirm the legal switch process.", href: "/guides/fsj-bfd-to-ausbildung-germany" },
      { label: "Do not assume an automatic status change; verify options with the local Ausl?nderbeh?rde.", href: "/guides/auslaenderbehoerde-residence-permit-appointment-basics" },
    ],
  }[route];

  return [
    {
      title: "1. Decide and research",
      items: [
        targetNote,
        ...routeResearch,
        { label: `Check the official mission page for ${countryLabel} and confirm the exact checklist for your route.`, href: mission.href, external: true },
      ],
    },
    {
      title: "2. Language and documents",
      items: [
        languageAction,
        { label: "Practise everyday German for real situations (appointments, housing, work/study). DeutschPraxis is a free independent practice app; use it as a supplement, not as proof of language level or a substitute for an official course/certificate.", href: "https://toluklar-deutsch-praxis.netlify.app", external: true },
        { label: "Gather core documents (passport, photos, CV/letters, certificates) and check translations/certifications required by your mission.", href: "/tools/document-checklist" },
        { label: "Use the cost calculator to plan your budget categories. Confirm current fees and required amounts with official sources.", href: "/tools/cost-calculator" },
      ],
    },
    {
      title: "3. Admission, contract, host family, or course",
      items: routeCommitment,
    },
    {
      title: "4. Visa proof and appointment",
      items: [
        ...proofAction,
        { label: "Book your appointment when your documents are ready and follow the exact instructions from your local mission. Appointment availability varies.", href: mission.href, external: true },
        { label: "Double-check your final document set against the official checklist shortly before submission.", href: "/tools/document-checklist" },
      ],
    },
    {
      title: "5. Arrival and registration",
      items: [
        ...afterArrival,
        { label: "Keep digital and paper copies of your visa, passport, insurance, and housing documents.", href: "/guides/first-30-days-in-germany-checklist" },
      ],
    },
    {
      title: "6. Next steps after arrival",
      items: nextSteps,
    },
  ];
}

export function TimelineEstimator() {
  const [route, setRoute] = useState<RouteKey>("studies");
  const [country, setCountry] = useState<ChecklistCountry>("india");
  const [level, setLevel] = useState<GermanLevel>("none-a1");
  const [target, setTarget] = useState<TargetStart>("within-6-months");
  const [show, setShow] = useState(false);

  const plan = useMemo(() => buildPlan(route, level, target, country), [route, level, target, country]);
  const mission = COUNTRY_SOURCES[country].mission;
  const countryLabel = COUNTRY_OPTIONS.find((o) => o.value === country)?.label ?? "your country";

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-white p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm">
            <span className="font-medium text-foreground">Route</span>
            <select
              value={route}
              onChange={(e) => {
                setRoute(e.target.value as RouteKey);
                setShow(false);
              }}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            >
              {(Object.keys(routeLabels) as RouteKey[]).map((key) => (
                <option key={key} value={key}>
                  {routeLabels[key]}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm">
            <span className="font-medium text-foreground">Where will you apply from?</span>
            <select
              value={country}
              onChange={(e) => {
                setCountry(e.target.value as ChecklistCountry);
                setShow(false);
              }}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            >
              {COUNTRY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm">
            <span className="font-medium text-foreground">Current German level</span>
            <select
              value={level}
              onChange={(e) => {
                setLevel(e.target.value as GermanLevel);
                setShow(false);
              }}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            >
              {(Object.keys(levelLabels) as GermanLevel[]).map((key) => (
                <option key={key} value={key}>
                  {levelLabels[key]}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm">
            <span className="font-medium text-foreground">Target start (planning only)</span>
            <select
              value={target}
              onChange={(e) => {
                setTarget(e.target.value as TargetStart);
                setShow(false);
              }}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            >
              {(Object.keys(targetLabels) as TargetStart[]).map((key) => (
                <option key={key} value={key}>
                  {targetLabels[key]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="mt-4 text-xs text-muted">
          This tool creates a planning sequence based on your selections. It does not estimate processing times, visa decisions, or appointment availability.
        </p>

        <button
          type="button"
          onClick={() => setShow(true)}
          className="mt-5 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand/30"
        >
          Show my planning timeline
        </button>
      </div>

      {show && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 print:border-gray-300 print:bg-white">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">Your planning sequence</p>
          <h2 className="mt-2 text-2xl font-bold text-foreground">{routeLabels[route]}</h2>
          <p className="mt-2 text-sm text-muted">
            Applying from <span className="font-medium text-foreground">{countryLabel}</span> · German level:{" "}
            <span className="font-medium text-foreground">{levelLabels[level]}</span> · Target start:{" "}
            <span className="font-medium text-foreground">{targetLabels[target]}</span>
          </p>

          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            <p className="font-semibold">Planning note (not a promise)</p>
            <p className="mt-1">
              This is a planning sequence, not a guarantee or legal advice. Start early, expect steps to overlap, and confirm current deadlines and requirements with your German mission, university, employer, host family, or course provider.
            </p>
          </div>

          <div className="mt-6 space-y-5">
            {plan.map((phase) => (
              <section key={phase.title} className="rounded-xl border border-border bg-white p-5">
                <h3 className="text-base font-semibold text-foreground">{phase.title}</h3>
                <ul className="mt-3 space-y-3">
                  {phase.items.map((item, index) => (
                    <li key={`${phase.title}-${index}`} className="flex gap-3 text-sm text-muted">
                      <span aria-hidden="true" className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-semibold text-brand">
                        {index + 1}
                      </span>
                      <span>
                        {item.href ? (
                          item.external ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-brand underline underline-offset-2 hover:text-brand-dark"
                            >
                              {item.label}
                            </a>
                          ) : (
                            <Link href={item.href} className="text-brand underline underline-offset-2 hover:text-brand-dark">
                              {item.label}
                            </Link>
                          )
                        ) : (
                          item.label
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="mt-6 border-t border-emerald-200 pt-4 text-sm text-muted">
            <p>
              Official mission starting point:{" "}
              <a href={mission.href} target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-2">
                {mission.label}
              </a>
            </p>
            <p className="mt-2 text-xs">
              Requirements, document formats, appointments, and decisions depend on your nationality, local mission, and personal case. Always verify with official sources.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
