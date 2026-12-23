export type ChecklistRoute = "studies" | "ausbildung" | "au-pair" | "language-course" | "fsj-bfd";
export type ChecklistCountry =
  | "india"
  | "nigeria"
  | "pakistan"
  | "kenya"
  | "ghana"
  | "china"
  | "japan"
  | "korea"
  | "sri-lanka"
  | "philippines"
  | "other";
export type ChecklistStage = "planning" | "preparing" | "applied" | "arrived";

export const ROUTE_OPTIONS: { value: ChecklistRoute; label: string }[] = [
  { value: "studies", label: "University studies" },
  { value: "ausbildung", label: "Ausbildung (vocational training)" },
  { value: "au-pair", label: "Au pair" },
  { value: "language-course", label: "Language course" },
  { value: "fsj-bfd", label: "FSJ / BFD (voluntary service)" },
];

export const COUNTRY_OPTIONS: { value: ChecklistCountry; label: string }[] = [
  { value: "india", label: "India" },
  { value: "nigeria", label: "Nigeria" },
  { value: "pakistan", label: "Pakistan" },
  { value: "kenya", label: "Kenya" },
  { value: "ghana", label: "Ghana" },
  { value: "china", label: "China" },
  { value: "japan", label: "Japan" },
  { value: "korea", label: "South Korea" },
  { value: "sri-lanka", label: "Sri Lanka" },
  { value: "philippines", label: "Philippines" },
  { value: "other", label: "Other country" },
];

export const STAGE_OPTIONS: { value: ChecklistStage; label: string }[] = [
  { value: "planning", label: "Just exploring" },
  { value: "preparing", label: "Collecting documents" },
  { value: "applied", label: "Application submitted" },
  { value: "arrived", label: "Already in Germany" },
];

type CountrySource = {
  mission: { label: string; href: string };
  study?: { label: string; href: string };
  training?: { label: string; href: string };
  note?: string;
};

// These links are taken from the verified country guides. They are starting points,
// not a replacement for the exact checklist published by your responsible mission.
export const COUNTRY_SOURCES: Record<ChecklistCountry, CountrySource> = {
  india: {
    mission: { label: "German Missions in India – Visa services", href: "https://india.diplo.de/in-en/service/2633540-2633540" },
    study: { label: "India checklist: Studies / preparatory college / language for intended studies", href: "https://india.diplo.de/in-en/service/2756350-2756350" },
    training: { label: "India checklist: Vocational training / search for training place", href: "https://india.diplo.de/in-en/service/2755806-2755806" },
    note: "Students from India may also need the APS. Check the APS India checklist before your mission appointment.",
  },
  nigeria: {
    mission: { label: "German Missions in Nigeria – Visa start", href: "https://nigeria.diplo.de/ng-en/service/visastart" },
    study: { label: "University studies (Nigeria checklist)", href: "https://nigeria.diplo.de/ng-en/2750690-2750690" },
    training: { label: "Vocational training (Nigeria checklist)", href: "https://nigeria.diplo.de/ng-en/2750908-2750908" },
    note: "Applications are commonly started through the Consular Services Portal; confirm the current process and jurisdiction.",
  },
  pakistan: {
    mission: { label: "German Missions in Pakistan", href: "https://pakistan.diplo.de/pk-en" },
    study: { label: "Students (Pakistan)", href: "https://pakistan.diplo.de/pk-en/service/2-study-visa-seite-1676104" },
    training: { label: "Vocational training checklist (Pakistan)", href: "https://pakistan.diplo.de/pk-en/service/2632952-2632952" },
    note: "Islamabad/Karachi jurisdiction can apply by region; verify which mission handles your application.",
  },
  kenya: {
    mission: { label: "German Embassy Nairobi – Visa and entry", href: "https://nairobi.diplo.de/ke-en/service/visa-entry" },
    study: { label: "National Visa for Studies (Nairobi)", href: "https://nairobi.diplo.de/ke-en/service/visa-entry/2629250-2629250" },
    training: { label: "Vocational training (Nairobi)", href: "https://nairobi.diplo.de/ke-en/service/visa-entry/2631294-2631294" },
    note: "Some categories are handled through an external provider; check the current mission notice.",
  },
  ghana: {
    mission: { label: "German Embassy Accra – Visa information", href: "https://accra.diplo.de/gh-en/service/-visainformation" },
    study: { label: "Studies and Language Courses (Accra)", href: "https://accra.diplo.de/gh-en/service/-visainformation/2615318-2615318" },
    training: { label: "Employment and qualification measures (Accra)", href: "https://accra.diplo.de/gh-en/service/-visainformation/2615312-2615312" },
    note: "The mission states applications are started online via the Consular Services Portal.",
  },
  china: {
    mission: { label: "German Missions in China – National visa", href: "https://china.diplo.de/cn-de/service/visa-einreise/nationales-visum-1209056" },
    study: { label: "Official study checklist (PDF, German)", href: "https://china.diplo.de/resource/blob/1302044/bb16f6a7016bc9407217ef6704d93955/pdf-merkblatt-natvisum-studium-data.pdf" },
    training: { label: "Official Ausbildung checklist (PDF, German)", href: "https://china.diplo.de/resource/blob/2382332/d591f076adb6dccc8cec58f39cc78c5b/pdf-merkblatt-natvisum-ausbildung-data.pdf" },
    note: "A separate official language-course checklist is linked in our China guide.",
  },
  japan: {
    mission: { label: "German Missions in Japan – Long-term stay", href: "https://japan.diplo.de/ja-ja/service/longterm-899240" },
    study: { label: "Student visa checklist (Japan mission)", href: "https://japan.diplo.de/ja-ja/service/studium-992854" },
    training: { label: "Employment / training / research (Japan mission)", href: "https://japan.diplo.de/ja-ja/service/arbeitsaufnahme-973582" },
    note: "Confirm current amounts and appointment steps on the official mission pages.",
  },
  korea: {
    mission: { label: "German Embassy Seoul – Long-term visa checklist page", href: "https://seoul.diplo.de/kr-ko/service/visa-einreise/1890394-1890394" },
    note: "Use the long-term visa page and confirm which section applies to your category.",
  },
  "sri-lanka": {
    mission: { label: "German Embassy Colombo", href: "https://sri-lanka.diplo.de/lk-en" },
    note: "Check the Embassy’s service pages and appointment system for the exact checklist for your category.",
  },
  philippines: {
    mission: { label: "German Embassy Manila", href: "https://manila.diplo.de/" },
    note: "Confirm the current checklist directly with the Embassy before applying.",
  },
  other: {
    mission: { label: "German Federal Foreign Office – Mission finder", href: "https://www.auswaertiges-amt.de/en/about-us/auslandsvertretungen/deutsche-auslandsvertretungen" },
    note: "Find your responsible German mission and download its exact document checklist.",
  },
};
