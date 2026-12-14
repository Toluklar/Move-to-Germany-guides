export type AffiliatePartner = {
  name: string;
  category: "language" | "blocked-account" | "insurance" | "visa" | "housing" | "money";
  description: string;
  href: string; // replace with your tracked affiliate URL
  cta: string;
  note?: string;
  badge?: string;
  partnerProgramUrl?: string; // where to apply for the affiliate/partner program
};

const env = (key: string, fallback: string) => process.env[key] || fallback;

export const AFFILIATES: AffiliatePartner[] = [
  // --- Language courses / tutors ---
  {
    name: "Lingoda",
    category: "language",
    description:
      "Online German classes with native teachers. Small groups or 1-on-1, from A1 to C1, with a structured curriculum.",
    href: env("NEXT_PUBLIC_AFF_LINGODA_URL", "https://www.lingoda.com/en/german"),
    cta: "Explore Lingoda German classes",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
    badge: "Popular for visas",
    partnerProgramUrl: "https://www.lingoda.com/en/affiliate/",
  },
  {
    name: "Preply",
    category: "language",
    description:
      "Find affordable 1-on-1 German tutors online and prepare for Goethe/TELC exams at your own pace.",
    href: env("NEXT_PUBLIC_AFF_PREPLY_URL", "https://preply.com/en/online/german-tutors"),
    cta: "Find a German tutor on Preply",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
    partnerProgramUrl: "https://preply.com/en/affiliate",
  },
  {
    name: "italki",
    category: "language",
    description:
      "Practice German conversation with native speakers and professional teachers. Flexible pay-per-lesson format.",
    href: env("NEXT_PUBLIC_AFF_ITALKI_URL", "https://www.italki.com/en/teachers/german"),
    cta: "Find a German teacher on italki",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
    partnerProgramUrl: "https://www.italki.com/affiliates",
  },

  // --- Blocked account (Sperrkonto) ---
  {
    name: "Expatrio",
    category: "blocked-account",
    description:
      "Blocked account (Sperrkonto) + health insurance packages accepted by German embassies. Fully digital setup.",
    href: env("NEXT_PUBLIC_AFF_EXPATRIO_URL", "https://www.expatrio.com/"),
    cta: "Open a blocked account with Expatrio",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
    badge: "All-in-one package",
    partnerProgramUrl: "https://www.expatrio.com/about-expatrio/partner-program",
  },
  {
    name: "Fintiba",
    category: "blocked-account",
    description:
      "Blocked account and health insurance tailored for international students and visa applicants.",
    href: env("NEXT_PUBLIC_AFF_FINTIBA_URL", "https://www.fintiba.com/"),
    cta: "Open a blocked account with Fintiba",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
    partnerProgramUrl: "https://www.fintiba.com/partners/",
  },
  {
    name: "Coracle",
    category: "blocked-account",
    description:
      "Blocked account option for Germany visa applicants. Simple online setup; compare fees and acceptance before choosing.",
    href: env("NEXT_PUBLIC_AFF_CORACLE_URL", "https://www.coracle.de/"),
    cta: "Open a blocked account with Coracle",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
    partnerProgramUrl: "https://www.coracle.de/",
  },

  // --- Health insurance ---
  {
    name: "DR-WALTER",
    category: "insurance",
    description:
      "Incoming/travel and student health insurance plans commonly used for German visa requirements (e.g. PROVISIT).",
    href: env("NEXT_PUBLIC_AFF_DRWALTER_URL", "https://www.dr-walter.com/en/"),
    cta: "Compare DR-WALTER insurance plans",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
    partnerProgramUrl: "https://www.dr-walter.com/en/partners.html",
  },
  {
    name: "Feather Insurance",
    category: "insurance",
    description:
      "Simple, English-friendly health insurance for expats, students, and freelancers in Germany.",
    href: env("NEXT_PUBLIC_AFF_FEATHER_URL", "https://feather-insurance.com/"),
    cta: "Get an insurance quote from Feather",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
    partnerProgramUrl: "https://feather-insurance.com/partners",
  },

  // --- Money / banking ---
  {
    name: "Wise",
    category: "money",
    description:
      "Low-fee international money transfers and multi-currency account. Useful for sending funds to your blocked account or first-month costs.",
    href: env("NEXT_PUBLIC_AFF_WISE_URL", "https://wise.com/"),
    cta: "Check Wise transfer fees",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
    partnerProgramUrl: "https://wise.com/partner-with-us/affiliates",
  },

  // --- Housing ---
  {
    name: "HousingAnywhere",
    category: "housing",
    description:
      "Book student and expat accommodation in Germany before you arrive. Useful for first-month housing proof.",
    href: env("NEXT_PUBLIC_AFF_HOUSINGANYWHERE_URL", "https://housinganywhere.com/"),
    cta: "Find accommodation on HousingAnywhere",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
    partnerProgramUrl: "https://housinganywhere.com/affiliate-program",
  },
];

export function affiliatesByCategory(category: AffiliatePartner["category"]) {
  return AFFILIATES.filter((a) => a.category === category);
}
