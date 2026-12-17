import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "German Visa & Moving Glossary",
  description: "Plain-English definitions of common German visa, housing, insurance, and arrival terms for non-EU newcomers: Anmeldung, Sperrkonto, Ausländerbehörde and more.",
  alternates: { canonical: "/glossary" },
};

const terms = [
  { term: "Anmeldung", meaning: "Registration of your address at the local registration office after you move into a home in Germany.", link: "/guides/anmeldung-germany-step-by-step" },
  { term: "Ausländerbehörde", meaning: "The local immigration authority responsible for residence permits and many post-arrival visa steps.", link: "/guides/first-30-days-in-germany-checklist" },
  { term: "Sperrkonto / blocked account", meaning: "A restricted bank account used by some applicants to show proof of funds for a visa.", link: "/guides/blocked-account-germany" },
  { term: "Verpflichtungserklärung", meaning: "A formal sponsorship undertaking in which a sponsor accepts financial responsibility under official rules.", link: "/guides/blocked-account-vs-sponsorship-germany" },
  { term: "HZB", meaning: "University entrance qualification (Hochschulzugangsberechtigung). Recognition depends on your certificate and program.", link: "/guides/studienkolleg-vs-direct-entry-germany" },
  { term: "Studienkolleg", meaning: "A preparatory course for applicants whose school qualification is not directly equivalent for German university entry.", link: "/guides/studienkolleg-vs-direct-entry-germany" },
  { term: "uni-assist", meaning: "An application service used by many German universities to check and forward international applications.", link: "/guides/uni-assist-vs-direct-application-germany" },
  { term: "APS certificate", meaning: "An academic verification document required in some visa processes; check the responsible German mission.", link: "/guides/aps-certificate-germany-who-needs-it-and-how-to-verify" },
  { term: "Warmmiete", meaning: "Rent including utilities and recurring additional costs, as specified in the contract.", link: "/guides/warm-miete-vs-kaltmiete-germany-rent-deposit-contract-basics" },
  { term: "Kaltmiete", meaning: "Base rent before utilities and additional costs.", link: "/guides/warm-miete-vs-kaltmiete-germany-rent-deposit-contract-basics" },
  { term: "WG", meaning: "Wohngemeinschaft: a shared flat where you rent a room and share common areas.", link: "/guides/student-dorm-vs-wg-vs-private-flat-germany" },
  { term: "GKV / PKV", meaning: "Statutory/public health insurance (GKV) and private health insurance (PKV/private plans).", link: "/guides/public-vs-private-health-insurance-germany-after-arrival" },
  { term: "SCHUFA", meaning: "A German credit-information agency used by many banks, landlords, and providers in their checks.", link: "/guides/schufa-german-bank-account-sim-basics-for-newcomers" },
  { term: "Ausbildung", meaning: "German vocational training that combines practical work with vocational school.", link: "/routes/ausbildung" },
  { term: "Feststellungsprüfung", meaning: "Assessment examination often taken at the end of Studienkolleg; requirements depend on the course and university.", link: "/guides/studienkolleg-vs-direct-entry-germany" },
];

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Glossary", href: "/glossary" }]} />
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">German visa &amp; moving glossary</h1>
      <p className="mt-4 text-muted">
        Plain-English definitions for terms you will see in visa checklists, university pages, rental ads, and after-arrival paperwork.
        Meanings can vary by authority and contract, so follow the official source for your case.
      </p>
      <dl className="mt-8 space-y-4">
        {terms.map((t) => (
          <div key={t.term} className="rounded-xl border border-border bg-white p-5">
            <dt className="font-semibold text-foreground">{t.term}</dt>
            <dd className="mt-1 text-sm leading-6 text-muted">
              {t.meaning}{" "}
              <Link className="text-brand underline underline-offset-2 hover:text-brand-dark" href={t.link}>
                Read more
              </Link>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
