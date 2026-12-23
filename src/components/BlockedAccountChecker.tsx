"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PrintButton } from "@/components/PrintButton";
import { COUNTRY_OPTIONS, COUNTRY_SOURCES, type ChecklistCountry } from "@/data/checklistSources";

type RouteKey = "studies" | "ausbildung" | "language-course" | "fsj-bfd" | "job-seeker-other";
type FundingPath = "blocked-account" | "salary-contract" | "sponsorship" | "not-sure";

const ROUTE_OPTIONS: { value: RouteKey; label: string }[] = [
  { value: "studies", label: "Student visa / studies" },
  { value: "ausbildung", label: "Ausbildung / vocational training" },
  { value: "language-course", label: "Language course visa" },
  { value: "fsj-bfd", label: "FSJ / BFD (voluntary service)" },
  { value: "job-seeker-other", label: "Job seeker / other (check mission)" },
];

const FUNDING_OPTIONS: { value: FundingPath; label: string }[] = [
  { value: "blocked-account", label: "Blocked account (Sperrkonto)" },
  { value: "salary-contract", label: "Salary / contract may cover costs" },
  { value: "sponsorship", label: "Formal sponsorship / obligation letter" },
  { value: "not-sure", label: "Not sure yet" },
];

const labelClass = "text-sm font-medium text-foreground";
const selectClass = "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-foreground focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

function Item({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 text-sm text-muted">
      <span className="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded border border-gray-300 bg-white text-xs" aria-hidden="true">□</span>
      <span>{children}</span>
    </li>
  );
}

export function BlockedAccountChecker() {
  const [route, setRoute] = useState<RouteKey>("studies");
  const [country, setCountry] = useState<ChecklistCountry>("india");
  const [funding, setFunding] = useState<FundingPath>("blocked-account");
  const [show, setShow] = useState(false);

  const source = COUNTRY_SOURCES[country];
  const countryLabel = COUNTRY_OPTIONS.find((o) => o.value === country)?.label ?? "your country";
  const routeLabel = ROUTE_OPTIONS.find((o) => o.value === route)?.label ?? "your route";

  const checks = useMemo(() => {
    const common = [
      "Find the current official checklist for your visa category on the responsible German mission website.",
      "Confirm which proof-of-funds options are accepted for your exact route (blocked account, formal obligation/sponsorship, scholarship, salary/contract, or another option).",
      "Check the current required amount or minimum income threshold on the mission checklist. Do not rely on old blog posts or screenshots.",
      "Confirm the required coverage period (how many months your funds must cover) and whether the amount is shown as total or monthly release.",
      "Make sure the name on every financial document matches your passport exactly.",
      "Keep proof of deposits, confirmations, contracts, and fee receipts.",
    ];

    const routeSpecific: string[] = [];
    if (route === "studies") {
      routeSpecific.push("Confirm whether a blocked account is the expected proof for students at your mission, or whether another accepted proof applies.");
      routeSpecific.push("If using a blocked account, confirm the current required total and monthly release with both the mission checklist and your provider before depositing.");
      routeSpecific.push("Check whether your admission, scholarship, or sponsor changes what the mission will accept.");
    }
    if (route === "ausbildung") {
      routeSpecific.push("Check whether your Ausbildung salary/contract is accepted as sufficient proof. If it is not sufficient, ask what alternative proof the mission accepts.");
      routeSpecific.push("If a blocked account or top-up is needed, confirm the exact shortfall and required period with the mission checklist.");
      routeSpecific.push("Do not assume a blocked account is always required or never required for Ausbildung; this depends on the mission and your contract.");
    }
    if (route === "language-course") {
      routeSpecific.push("Confirm the proof-of-funds amount for your course duration, not a generic student figure.");
      routeSpecific.push("Check whether course fees already paid reduce or change the proof you need to show.");
      routeSpecific.push("Confirm that your course booking and financial proof cover the same period.");
    }

    if (route === "fsj-bfd") {
      routeSpecific.push("Confirm the exact proof-of-funds requirement on your local mission checklist for voluntary service (FSJ/BFD). Requirements can vary by case and mission.");
      routeSpecific.push("Do not assume a blocked account is required or accepted. Use only the evidence type your mission instructions specify.");
      routeSpecific.push("Keep your signed FSJ/BFD agreement and written details of pocket money/benefits, because they may affect what you need to show.");
    }

    if (route === "fsj-bfd") {
      routeSpecific.push("Confirm the exact proof-of-funds requirement on your local mission checklist for voluntary service (FSJ/BFD). Requirements can vary by case and mission.");
      routeSpecific.push("Do not assume a blocked account is required or accepted. Use only the evidence type your mission instructions specify.");
      routeSpecific.push("Keep your signed FSJ/BFD agreement and written details of pocket money/benefits, because they may affect what you need to show.");
    }
    if (route === "job-seeker-other") {
      routeSpecific.push("Use the exact visa category name from your mission checklist; proof-of-funds rules can differ by category.");
      routeSpecific.push("Confirm whether a blocked account is accepted for your specific category before opening one.");
    }

    const fundingSpecific: string[] = [];
    if (funding === "blocked-account") {
      fundingSpecific.push("Compare provider acceptance, setup fees, transfer fees, monthly fees, and payout process. Confirm the provider is accepted by your mission.");
      fundingSpecific.push("Before depositing, confirm: required amount, monthly release amount, buffer/fees, processing time, and cancellation/refund rules.");
      fundingSpecific.push("After opening, download the official confirmation/blocked-amount notice in the format your mission expects.");
    }
    if (funding === "salary-contract") {
      fundingSpecific.push("Check the contract for start date, salary, employer details, and whether the mission considers it sufficient for your first year/period.");
      fundingSpecific.push("Ask the mission what happens if salary is insufficient or starts later than arrival; a separate proof may be required for the gap.");
      fundingSpecific.push("Keep the signed contract and any mission-required forms ready.");
    }
    if (funding === "sponsorship") {
      fundingSpecific.push("Confirm the exact sponsorship form accepted by your mission (for example a formal obligation letter where applicable).");
      fundingSpecific.push("Check who can sponsor, what documents the sponsor must provide, and how long processing takes.");
      fundingSpecific.push("Do not rely on an informal support letter unless your mission explicitly accepts it.");
    }
    if (funding === "not-sure") {
      fundingSpecific.push("Start with the mission checklist, then compare accepted options: blocked account, sponsorship, scholarship, or contract/salary.");
      fundingSpecific.push("Use the comparison guide before paying any provider or submitting documents.");
    }

    return { common, routeSpecific, fundingSpecific };
  }, [route, funding]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
        <p className="font-semibold">Verify the current amount before you pay</p>
        <p className="mt-1">Blocked-account amounts and accepted proof can change. This tool does <strong>not</strong> guess the current number. Use your official mission checklist and your provider&apos;s current terms before depositing money.</p>
      </div>

      <div className="rounded-2xl border border-border bg-white p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className={labelClass}>Route</span>
            <select className={selectClass} value={route} onChange={(e) => { setRoute(e.target.value as RouteKey); setShow(false); }}>
              {ROUTE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Where will you apply from?</span>
            <select className={selectClass} value={country} onChange={(e) => { setCountry(e.target.value as ChecklistCountry); setShow(false); }}>
              {COUNTRY_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
          <label className="block">
            <span className={labelClass}>Proof-of-funds option</span>
            <select className={selectClass} value={funding} onChange={(e) => { setFunding(e.target.value as FundingPath); setShow(false); }}>
              {FUNDING_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
        </div>

        <p className="mt-4 text-xs text-muted">
          You&apos;ll get a personalized verification checklist and official links for your mission. No guessed amounts.
        </p>

        <button
          type="button"
          onClick={() => setShow(true)}
          className="mt-5 inline-flex items-center rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand/30"
        >
          Show what to verify now
        </button>
      </div>

      {show && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 print:border-gray-300 print:bg-white">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">Your verification checklist</p>
                <h2 className="mt-2 text-2xl font-bold text-foreground">{routeLabel}</h2>
                <p className="mt-2 text-sm text-muted">Applying from <span className="font-medium text-foreground">{countryLabel}</span>. Confirm every item with official sources before paying or submitting.</p>
              </div>
              <PrintButton label="Print checklist" />
            </div>

            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
              <p className="font-semibold">Important</p>
              <p className="mt-1">The required blocked-account amount and accepted proof can change. Your local German mission&apos;s current checklist is the source of truth. This is not legal or financial advice.</p>
            </div>
          </div>

          <section className="rounded-2xl border border-border bg-white p-5">
            <h3 className="text-lg font-semibold text-foreground">Verify with official sources</h3>
            <ul className="mt-3 space-y-2">
              {checks.common.map((item) => <Item key={item}>{item}</Item>)}
            </ul>
          </section>

          <section className="rounded-2xl border border-border bg-white p-5">
            <h3 className="text-lg font-semibold text-foreground">Route-specific checks</h3>
            <ul className="mt-3 space-y-2">
              {checks.routeSpecific.map((item) => <Item key={item}>{item}</Item>)}
            </ul>
          </section>

          <section className="rounded-2xl border border-border bg-white p-5">
            <h3 className="text-lg font-semibold text-foreground">Funding-option checks</h3>
            <ul className="mt-3 space-y-2">
              {checks.fundingSpecific.map((item) => <Item key={item}>{item}</Item>)}
            </ul>
          </section>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
            <h3 className="text-lg font-semibold text-foreground">Official links to check now</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a className="text-brand underline" href={source.mission.href} target="_blank" rel="noopener noreferrer">{source.mission.label}</a></li>
              {source.study && (route === "studies" || route === "language-course") && (
                <li><a className="text-brand underline" href={source.study.href} target="_blank" rel="noopener noreferrer">{source.study.label}</a></li>
              )}
              {source.training && route === "ausbildung" && (
                <li><a className="text-brand underline" href={source.training.href} target="_blank" rel="noopener noreferrer">{source.training.label}</a></li>
              )}
              <li><a className="text-brand underline" href="https://www.auswaertiges-amt.de/en/visa-service" target="_blank" rel="noopener noreferrer">German Federal Foreign Office – Visa service</a></li>
              <li><a className="text-brand underline" href="https://digital.diplo.de/visa" target="_blank" rel="noopener noreferrer">Digital Consular Services Portal</a></li>
              <li><Link className="text-brand underline" href="/guides/proof-of-financial-resources-germany-visa">Proof of financial resources: options overview</Link></li>
              <li><Link className="text-brand underline" href="/guides/blocked-account-amount-germany-2026">Blocked account amount: how to confirm the current number</Link></li>
              <li><Link className="text-brand underline" href="/guides/blocked-account-vs-sponsorship-germany">Blocked account vs. sponsorship</Link></li>
              <li><Link className="text-brand underline" href="/guides/best-blocked-account-for-german-visa">Best blocked account providers (comparison)</Link></li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
