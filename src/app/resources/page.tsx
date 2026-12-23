import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Official Resources & Useful Tools",
  description:
    "Trusted official resources for moving to Germany: visa portals, Make it in Germany, anabin, blocked account/insurance providers, and planning tools.",
  alternates: { canonical: "/resources" },
};

const groups = [
  {
    title: "Official visa & immigration sources",
    items: [
      { name: "German Federal Foreign Office – Visa services", href: "https://www.auswaertiges-amt.de/en/visa-service", note: "Official visa information and mission links." },
      { name: "Digital Consular Services Portal", href: "https://digital.diplo.de/visa", note: "Online visa applications (where available)." },
      { name: "Make it in Germany", href: "https://www.make-it-in-germany.com/en/", note: "Official portal for skilled workers, study, and training." },
      { name: "German missions worldwide (finder)", href: "https://www.auswaertiges-amt.de/en/about-us/auslandsvertretungen/deutsche-auslandsvertretungen", note: "Find the embassy/consulate responsible for you." },
    ],
  },
  {
    title: "Recognition & study",
    items: [
      { name: "anabin", href: "https://anabin.kmk.org/", note: "Check recognition of foreign qualifications (Germany)." },
      { name: "DAAD", href: "https://www.daad.de/en/", note: "Study in Germany information and scholarships." },
      { name: "uni-assist", href: "https://www.uni-assist.de/en/", note: "Application service used by many German universities." },
    ],
  },
  {
    title: "Work & vocational training",
    items: [
      { name: "Make it in Germany ? Training", href: "https://www.make-it-in-germany.com/en/study-training/training-in-germany", note: "Official Ausbildung info." },
      { name: "Bundesagentur f?r Arbeit (Jobb?rse)", href: "https://www.arbeitsagentur.de/en", note: "Federal Employment Agency job portal." },
    ],
  },
  {
    title: "Voluntary service (FSJ / BFD)",
    items: [
      { name: "BAFzA - Voluntary services", href: "https://www.bafza.de/", note: "Official federal information about voluntary services in Germany (verify the current program page)." },
      { name: "Bundesfreiwilligendienst (official portal)", href: "https://www.bundes-freiwilligendienst.de/", note: "Official BFD portal. Check eligibility and placement details directly." },
      { name: "FSJ/BFD guide (non-EU)", href: "/guides/fsj-bfd-voluntary-service-germany-guide", note: "Cautious planning guide for non-EU applicants." },
      { name: "FSJ/BFD to Ausbildung", href: "/guides/fsj-bfd-to-ausbildung-germany", note: "Realistic next-step guide (no automatic switch)." },
    ],
  },
  {
    title: "Money, funding & proof of funds",
    items: [
      { name: "DAAD - Scholarships & funding", href: "https://www.daad.de/en/studying-in-germany/scholarships/", note: "Official scholarship and funding database for study in Germany." },
      { name: "DAAD - Costs of education and living", href: "https://www.daad.de/en/studying-in-germany/living-in-germany/finances/", note: "Official overview of typical student costs." },
      { name: "Proof of financial resources (guide)", href: "/guides/proof-of-financial-resources-germany-visa", note: "Compare blocked account, sponsorship, scholarship, and contract options." },
      { name: "Blocked account checker", href: "/tools/blocked-account-checker", note: "Verify what to check before opening a blocked account (no guessed amounts)." },
    ],
  },
  {
    title: "City cost of living (compare before you choose)",
    items: [
      { name: "Berlin", href: "/guides/cost-of-living-in-berlin-for-students-and-ausbildung", note: "Budget ranges and housing pressure notes." },
      { name: "Munich", href: "/guides/cost-of-living-in-munich-for-students-and-ausbildung", note: "Often higher rent ? verify local listings." },
      { name: "Hamburg", href: "/guides/cost-of-living-in-hamburg-for-students-and-ausbildung", note: "Plan housing and deposit early." },
      { name: "Frankfurt", href: "/guides/cost-of-living-in-frankfurt-for-students-and-ausbildung", note: "Finance hub with higher living costs." },
      { name: "Cologne", href: "/guides/cost-of-living-in-cologne-for-students-and-ausbildung", note: "Compare rent by neighborhood." },
      { name: "Stuttgart", href: "/guides/cost-of-living-in-stuttgart-for-students-and-ausbildung", note: "Industrial region; housing varies." },
      { name: "D?sseldorf / Dortmund / Leipzig / more", href: "/guides", note: "Use the Guides search/filter to compare all city guides." },
    ],
  },
  {
    title: "Decision guides & newcomer setup",
    items: [
      { name: "Proof of funds by route", href: "/guides/blocked-account-vs-other-proof-of-funds-options-by-route", note: "Compare blocked account, sponsorship, and other proof-of-funds options by route." },
      { name: "uni-assist vs direct application", href: "/guides/uni-assist-vs-direct-application-germany", note: "Check whether a university uses an application service or direct applications." },
      { name: "APS certificate basics", href: "/guides/aps-certificate-germany-who-needs-it-and-how-to-verify", note: "Who may need APS and how to verify with official sources." },
      { name: "Warmmiete vs Kaltmiete", href: "/guides/warm-miete-vs-kaltmiete-germany-rent-deposit-contract-basics", note: "Rent, deposit, and contract basics for newcomers." },
      { name: "SCHUFA, bank & SIM basics", href: "/guides/schufa-german-bank-account-sim-basics-for-newcomers", note: "Set up after arrival without guessing what providers require." },
      { name: "Visa glossary", href: "/glossary", note: "Plain-English definitions of common German moving terms." },
    ],
  },
  {
    title: "Trust & verification",
    items: [
      { name: "Verify employers & admission", href: "/guides/how-to-verify-a-german-employer-or-admission-and-avoid-scams", note: "Scam red flags and safe verification steps." },
      { name: "Embassy appointment mistakes", href: "/guides/german-embassy-appointment-and-document-checklist-mistakes", note: "Common document and appointment problems to avoid." },
      { name: "Family reunification basics", href: "/guides/family-reunification-basics-for-german-citizens-and-residents", note: "Careful overview of spouse/children vs parent rules; verify locally." },
      { name: "Tax ID (IdNr) after Anmeldung", href: "/guides/tax-id-germany-after-anmeldung", note: "What the IdNr is, how it usually arrives, and what to do if it does not." },
      { name: "Ausländerbehörde appointment basics", href: "/guides/auslaenderbehoerde-residence-permit-appointment-basics", note: "How to prepare for a residence-permit appointment after arrival." },
    ],
  },
  {
    title: "Language course planning",
    items: [
      { name: "Language course visa requirements", href: "/guides/german-language-course-visa-requirements", note: "Requirements, documents, proof of funds, and switching cautions." },
      { name: "Course types & intensity", href: "/guides/german-language-course-types-and-intensity", note: "How to choose a course that matches mission checklist expectations." },
      { name: "Work/study rules during a language course", href: "/guides/work-and-study-rules-during-german-language-course", note: "What to verify before working, interning, or studying." },
      { name: "After a language course: next step", href: "/guides/after-language-course-next-step", note: "Plan the move to studies, Studienkolleg, or Ausbildung." },
      { name: "DeutschPraxis (external practice app)", href: "https://toluklar-deutsch-praxis.netlify.app", note: "Situation-based German practice (A1-C2) for life in Germany. External app with its own terms/privacy." },
    ],
  },
  {
    title: "Practical planning (compare before using)",
    items: [
      { name: "Blocked account providers (compare)", href: "/guides/best-blocked-account-for-german-visa", note: "Our comparison guide (Expatrio/Fintiba/Coracle)." },
      { name: "Health insurance for visa (guide)", href: "/guides/health-insurance-for-german-visa", note: "What kind of insurance you need and when." },
      { name: "German courses (compare)", href: "/guides/best-german-language-courses-online", note: "Lingoda/Preply and how to choose." },
      { name: "Timeline estimator", href: "/tools/timeline-estimator", note: "Plan your move sequence without guessed processing times." },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Resources", href: "/resources" }]} />
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Official Resources &amp; Useful Tools</h1>
      <p className="mt-4 text-muted">
        A curated list of official sources and practical tools for planning a move to Germany. Always prioritize the
        German mission responsible for your application.
      </p>

      <div className="mt-8 space-y-8">
        {groups.map((g) => (
          <section key={g.title}>
            <h2 className="text-xl font-semibold text-foreground">{g.title}</h2>
            <ul className="mt-4 space-y-3">
              {g.items.map((item) => (
                <li key={item.href} className="rounded-xl border border-border bg-white p-4">
                  <a className="font-medium text-brand hover:underline" href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                    {item.name}
                  </a>
                  <p className="mt-1 text-sm text-muted">{item.note}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
