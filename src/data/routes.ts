export type RouteInfo = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  href: string;
  icon: string;
  color: string;
  forWho: string[];
  highlights: string[];
};

export const ROUTES: RouteInfo[] = [
  {
    slug: "studies",
    title: "Study in Germany",
    shortTitle: "Studies",
    tagline: "Get a degree at a German university",
    description:
      "Step-by-step guidance for non-EU students: choosing a program, admission, blocked account, student visa, health insurance, and settling in.",
    href: "/routes/studies",
    icon: "🎓",
    color: "bg-emerald-50 border-emerald-200",
    forWho: [
      "You want a bachelor’s or master’s degree",
      "You can fund living costs (blocked account)",
      "You meet academic & language requirements",
    ],
    highlights: ["Generally no tuition at most public universities", "Post-study job-seeking route (check current rules)", "Work part-time within visa conditions"],
  },
  {
    slug: "ausbildung",
    title: "Ausbildung in Germany",
    shortTitle: "Ausbildung",
    tagline: "Earn while you learn a skilled trade",
    description:
      "How to find an Ausbildung contract, meet German language requirements, apply for the vocational training visa, and start your career in Germany.",
    href: "/routes/ausbildung",
    icon: "🛠️",
    color: "bg-amber-50 border-amber-200",
    forWho: [
      "You prefer hands-on training over university",
      "You want a monthly training salary",
      "You’re ready to learn German (usually B1/B2)",
    ],
    highlights: ["Training salary under your contract", "Many recognized occupations", "Possible step toward long-term residence"],
  },
  {
    slug: "au-pair",
    title: "Au Pair in Germany",
    shortTitle: "Au Pair",
    tagline: "Live with a host family and learn German",
    description:
      "Everything non-EU au pairs need: eligibility, finding a host family, the au pair visa, pocket money, insurance, and your rights.",
    href: "/routes/au-pair",
    icon: "🤝",
    color: "bg-sky-50 border-sky-200",
    forWho: [
      "You meet the current au pair age rules and enjoy working with children",
      "You want to immerse yourself in German life",
      "You have basic German (A1) and want to improve",
    ],
    highlights: ["Room, board & pocket money provided", "Cultural immersion with a host family", "Great stepping stone to other visas"],
  },
  {
    slug: "language-course",
    title: "German Language Course Visa",
    shortTitle: "Language Course",
    tagline: "Come to Germany to learn German intensively",
    description:
      "How to get a German language course visa: course requirements, proof of funds, health insurance, and how to transition to study or work after.",
    href: "/routes/language-course",
    icon: "🗣️",
    color: "bg-rose-50 border-rose-200",
    forWho: [
      "You need to reach B1/B2/C1 in Germany",
      "You plan to study or train after the course",
      "You can show funds for the course & living costs",
    ],
    highlights: ["Intensive courses (hours vary by provider)", "Pathway to student or Ausbildung visa", "Live in Germany while you learn"],
  },
  {
    slug: "fsj",
    title: "FSJ in Germany (Voluntary Social Year)",
    shortTitle: "FSJ",
    tagline: "Do a voluntary social year and gain real-life experience",
    description:
      "How non-EU applicants can explore a Freiwilliges Soziales Jahr (FSJ): find a placement, confirm the contract and insurance, check visa requirements with the German mission, and plan costs and next steps.",
    href: "/routes/fsj",
    icon: "🤝",
    color: "bg-teal-50 border-teal-200",
    forWho: [
      "You want structured voluntary work in a social setting",
      "You have (or can secure) a confirmed FSJ placement and agreement",
      "You can meet the visa, language, and insurance requirements for your case",
    ],
    highlights: ["Real-life experience and German practice", "A possible bridge to your next step", "Requirements depend on placement and embassy"],
  },
];
