export type AffiliatePartner = {
  name: string;
  category: "language" | "blocked-account" | "insurance" | "visa" | "housing" | "money";
  description: string;
  href: string;
  cta: string;
  note?: string;
  badge?: string;
};

export const AFFILIATES: AffiliatePartner[] = [
  {
    name: "Lingoda",
    category: "language",
    description: "Online German classes with native teachers. Small groups or 1-on-1, from A1 to C1, with a structured curriculum.",
    href: "https://www.lingoda.com/en/german",
    cta: "Explore Lingoda German classes",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
    badge: "Popular for visas",
  },
  {
    name: "Preply",
    category: "language",
    description: "Find affordable 1-on-1 German tutors online and prepare for Goethe/TELC exams at your own pace.",
    href: "https://preply.com/en/online/german-tutors",
    cta: "Find a German tutor on Preply",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
  },
  {
    name: "Expatrio",
    category: "blocked-account",
    description: "Blocked account (Sperrkonto) + health insurance packages accepted by German embassies. Fully digital setup.",
    href: "https://www.expatrio.com/",
    cta: "Open a blocked account with Expatrio",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
    badge: "All-in-one package",
  },
  {
    name: "Fintiba",
    category: "blocked-account",
    description: "Blocked account and health insurance tailored for international students and visa applicants.",
    href: "https://www.fintiba.com/",
    cta: "Open a blocked account with Fintiba",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
  },
  {
    name: "DR-WALTER",
    category: "insurance",
    description: "Incoming/travel and student health insurance plans that meet German visa requirements.",
    href: "https://www.dr-walter.com/en/",
    cta: "Compare DR-WALTER insurance plans",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
  },
  {
    name: "Feather Insurance",
    category: "insurance",
    description: "Simple, English-friendly health insurance for expats, students, and freelancers in Germany.",
    href: "https://feather-insurance.com/",
    cta: "Get an insurance quote from Feather",
    note: "Affiliate link – we may earn a commission at no extra cost to you.",
  },
];

export function affiliatesByCategory(category: AffiliatePartner["category"]) {
  return AFFILIATES.filter((a) => a.category === category);
}
