import { getAllGuides } from "@/lib/guides";
import { ROUTES } from "@/data/routes";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION, absoluteUrl } from "@/lib/site";

const topicLabels: Record<string, string> = {
  studies: "Studies & student visa",
  ausbildung: "Ausbildung & vocational training",
  "au-pair": "Au pair",
  "language-course": "German language course",
  fsj: "FSJ (voluntary social year)",
  general: "General moving, money, housing & arrival",
};

export function GET() {
  const guides = getAllGuides();
  const lines: string[] = [];

  lines.push(`# ${SITE_NAME}`);
  lines.push("");
  lines.push(`> ${SITE_DESCRIPTION}`);
  lines.push("");
  lines.push(
    "Practical, source-checked guides for non-EU nationals moving to Germany. All guides are general information, not legal or immigration advice. Verify every requirement with the German Federal Foreign Office or your local German mission before applying.",
  );
  lines.push("");

  lines.push("## Start here");
  lines.push("");
  lines.push(`- [Home](${absoluteUrl("/")}): Overview of routes to Germany (studies, Ausbildung, au pair, language course, FSJ).`);
  lines.push(`- [Route quiz](${absoluteUrl("/tools/route-quiz")}): Find which route fits your situation.`);
  lines.push(`- [Guides](${absoluteUrl("/guides")}): Browse all guides by topic.`);
  lines.push(`- [Glossary](${absoluteUrl("/glossary")}): Plain-English visa and arrival terms.`);
  lines.push(`- [Official resources](${absoluteUrl("/resources")}): Verified government and official portals.`);
  lines.push("");

  lines.push("## Routes to Germany");
  lines.push("");
  for (const r of ROUTES) {
    lines.push(`- [${r.title}](${absoluteUrl(r.href)}): ${r.tagline}`);
  }
  lines.push("");

  lines.push("## Guides");
  lines.push("");
  for (const [route, label] of Object.entries(topicLabels)) {
    const group = guides.filter((g) => g.route === route);
    if (group.length === 0) continue;
    lines.push(`### ${label}`);
    lines.push("");
    for (const g of group) {
      lines.push(`- [${g.title}](${absoluteUrl(`/guides/${g.slug}`)}): ${g.description}`);
    }
    lines.push("");
  }

  lines.push("## Tools");
  lines.push("");
  lines.push(`- [Cost calculator](${absoluteUrl("/tools/cost-calculator")}): Rough first-month budget planner.`);
  lines.push(`- [Document checklist](${absoluteUrl("/tools/document-checklist")}): Route and stage based planning checklist.`);
  lines.push(`- [Blocked account checker](${absoluteUrl("/tools/blocked-account-checker")}): Verification-only tool; no amounts guessed.`);
  lines.push(`- [Timeline estimator](${absoluteUrl("/tools/timeline-estimator")}): Planning sequence, not a promise of processing times.`);
  lines.push("");
  lines.push(`Canonical site: ${SITE_URL}`);

  return new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
