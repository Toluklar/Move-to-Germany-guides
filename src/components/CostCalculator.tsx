"use client";

import { useMemo, useState } from "react";

function eur(n: number) {
  return new Intl.NumberFormat("en-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
}

export function CostCalculator() {
  const [route, setRoute] = useState("ausbildung");
  const [city, setCity] = useState("mid");
  const [flight, setFlight] = useState(700);
  const [visaFee, setVisaFee] = useState(75);
  const [insurance, setInsurance] = useState(100);
  const [docs, setDocs] = useState(150);
  const [rent, setRent] = useState(500);
  const [depositMonths, setDepositMonths] = useState(1);
  const [monthlyLiving, setMonthlyLiving] = useState(450);
  const [blockedAccount, setBlockedAccount] = useState(0);
  const [buffer, setBuffer] = useState(500);

  const cityRent: Record<string, number> = { low: 350, mid: 500, high: 850 };
  const cityLiving: Record<string, number> = { low: 350, mid: 450, high: 650 };

  const applyCity = (v: string) => {
    setCity(v);
    setRent(cityRent[v]);
    setMonthlyLiving(cityLiving[v]);
  };

  const totals = useMemo(() => {
    const upfront = flight + visaFee + insurance + docs + rent * depositMonths + rent + monthlyLiving + buffer + blockedAccount;
    const monthly = rent + monthlyLiving;
    return { upfront, monthly };
  }, [flight, visaFee, insurance, docs, rent, depositMonths, monthlyLiving, buffer, blockedAccount]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-white p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm">
            <span className="font-medium text-foreground">Route</span>
            <select value={route} onChange={(e) => setRoute(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2">
              <option value="ausbildung">Ausbildung</option>
              <option value="studies">Studies</option>
              <option value="language-course">Language course</option>
              <option value="au-pair">Au pair</option>
            </select>
          </label>
          <label className="text-sm">
            <span className="font-medium text-foreground">City cost level</span>
            <select value={city} onChange={(e) => applyCity(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2">
              <option value="low">Lower-cost city</option>
              <option value="mid">Mid-size city</option>
              <option value="high">Expensive city (Munich/Frankfurt etc.)</option>
            </select>
          </label>
          {[
            ["Flight (one-way)", flight, setFlight],
            ["Visa fee (confirm locally)", visaFee, setVisaFee],
            ["Entry insurance / initial insurance", insurance, setInsurance],
            ["Translations/documents", docs, setDocs],
            ["Monthly rent (shared)", rent, setRent],
            ["Deposit (months of rent)", depositMonths, setDepositMonths],
            ["Monthly living (food/transport/phone)", monthlyLiving, setMonthlyLiving],
            ["Blocked account deposit (0 if not needed)", blockedAccount, setBlockedAccount],
            ["Safety buffer", buffer, setBuffer],
          ].map(([label, val, setter]) => (
            <label key={String(label)} className="text-sm">
              <span className="font-medium text-foreground">{label as string}</span>
              <input type="number" min={0} value={val as number} onChange={(e) => (setter as (n: number) => void)(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" />
            </label>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted">Tip: For Ausbildung, blocked account may be 0 if your salary is accepted as proof. For students/language courses it’s often required — confirm the current amount with your mission/provider.</p>
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
        <h2 className="text-lg font-semibold text-foreground">Estimated budget</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-4 border border-border">
            <p className="text-sm text-muted">Estimated monthly living cost</p>
            <p className="mt-1 text-2xl font-bold text-foreground">{eur(totals.monthly)}</p>
          </div>
          <div className="rounded-xl bg-white p-4 border border-border">
            <p className="text-sm text-muted">Estimated upfront cash needed</p>
            <p className="mt-1 text-2xl font-bold text-brand">{eur(totals.upfront)}</p>
            <p className="mt-1 text-xs text-muted">Includes first month + deposit + buffer{blockedAccount > 0 ? " + blocked account deposit" : ""}.</p>
          </div>
        </div>
        <p className="mt-4 text-xs text-muted">
          <strong>Disclaimer:</strong> Rough estimate only. Real costs vary by country, city, provider, and visa route. Blocked-account required amounts change — confirm with your local German mission.
          {route === "ausbildung" ? " Ausbildung trainees usually receive a monthly salary that can offset living costs." : ""}
        </p>
      </div>
    </div>
  );
}
