import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { NewsletterForm } from "@/components/NewsletterForm";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Move to Germany Checklist (Free)",
  description:
    "A practical step-by-step checklist for non-EU nationals moving to Germany: route choice, documents, visa, blocked account, insurance, and arrival steps.",
  alternates: { canonical: "/checklist" },
};

function Item({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-1 inline-flex h-5 w-5 flex-none items-center justify-center rounded border border-gray-300 bg-white text-xs">□</span>
      <span>{children}</span>
    </li>
  );
}

export default function ChecklistPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Checklist", href: "/checklist" }]} />
      <p className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-brand">Free resource</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground">Move to Germany Checklist</h1>
      <p className="mt-4 text-muted">
        A practical checklist for non-EU nationals. Use it to plan your route, documents, visa appointment, and first weeks in Germany.
        Always confirm the exact requirements with your local German mission.
      </p>
      <div className="mt-4">
        <PrintButton />
      </div>

      <div className="mt-8 space-y-8">
        <section className="rounded-2xl border border-border bg-white p-6">
          <h2 className="text-xl font-semibold text-foreground">1) Choose your route</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <Item>Pick a route: <Link className="text-brand underline" href="/routes/studies">Studies</Link>, <Link className="text-brand underline" href="/routes/ausbildung">Ausbildung</Link>, <Link className="text-brand underline" href="/routes/au-pair">Au pair</Link>, or <Link className="text-brand underline" href="/routes/language-course">Language course</Link>.</Item>
            <Item>Confirm you meet the basic eligibility (qualification, age/placement rules, language, funds).</Item>
            <Item>Read the route guide and the main visa guide for your route.</Item>
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-white p-6">
          <h2 className="text-xl font-semibold text-foreground">2) Language &amp; documents</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <Item>Check the required German/English level for your route and book the exam if needed.</Item>
            <Item>Start practising everyday German for appointments, housing, and work/study situations. A free independent tool like <a className="text-brand underline" href="https://toluklar-deutsch-praxis.netlify.app" target="_blank" rel="noopener noreferrer">DeutschPraxis</a> can help with daily practice, but it does not replace an official course or certificate required by a mission, school, or employer.</Item>
            <Item>Collect passport, photos, CV, motivation letter (if needed), and route-specific confirmations (admission/contract/course/placement).</Item>
            <Item>Check recognition requirements (school/university) and get certified translations/copies as required.</Item>
            <Item>Download the exact checklist from your local German mission.</Item>
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-white p-6">
          <h2 className="text-xl font-semibold text-foreground">3) Money, insurance, appointment</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <Item>Confirm proof-of-funds rules. If a blocked account is required, confirm the <Link className="text-brand underline" href="/guides/blocked-account-amount-germany-2026">current required amount</Link>.</Item>
            <Item>Arrange travel/incoming health insurance for the visa phase (and plan German insurance for after arrival).</Item>
            <Item>Book your visa appointment early and prepare originals + copies.</Item>
            <Item>Budget for visa fee, translations, travel, and first-month costs.</Item>
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-white p-6">
          <h2 className="text-xl font-semibold text-foreground">4) After approval &amp; arrival</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <Item>Arrange housing (at least temporary) and keep address documents.</Item>
            <Item>Register your address (Anmeldung) after arrival.</Item>
            <Item>Activate health insurance / blocked account as required.</Item>
            <Item>Apply for the residence permit at the local Ausländerbehörde before your entry visa expires.</Item>
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-white p-6">
          <h2 className="text-xl font-semibold text-foreground">5) Keep going after arrival</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <Item>Work through the <Link className="text-brand underline" href="/guides/first-30-days-in-germany-checklist">first 30 days checklist</Link>.</Item>
            <Item>Register your address: <Link className="text-brand underline" href="/guides/anmeldung-germany-step-by-step">Anmeldung guide</Link>.</Item>
            <Item>Set up money and insurance: <Link className="text-brand underline" href="/guides/german-bank-account-for-newcomers">bank account</Link> and <Link className="text-brand underline" href="/guides/switching-health-insurance-after-arrival">insurance switch</Link>.</Item>
            <Item>Get connected: <Link className="text-brand underline" href="/guides/phone-and-transport-in-germany-for-newcomers">phone &amp; transport</Link> and <Link className="text-brand underline" href="/guides/housing-in-germany-for-students-and-ausbildung">housing</Link>.</Item>
            <Item>Keep practising German for real appointments and daily life. <a className="text-brand underline" href="https://toluklar-deutsch-praxis.netlify.app" target="_blank" rel="noopener noreferrer">DeutschPraxis</a> is an independent free practice app (useful supplement, not an official certificate).</Item>
          </ul>
        </section>
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-[#f7f9fc] p-6 sm:p-8">
        <h2 className="text-lg font-semibold tracking-tight text-ink">Get the checklist + updates</h2>
        <p className="mt-2 text-sm leading-7 text-muted">We&apos;ll send the checklist and notify you when important visa rules change. No spam.</p>
        <div className="mt-5 max-w-md">
          <NewsletterForm />
        </div>
      </div>

      <p className="mt-8 text-xs text-muted">
        Informational only. Always verify with your local German embassy/consulate and official sources.
      </p>
    </div>
  );
}
