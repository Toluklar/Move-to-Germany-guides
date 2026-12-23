import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type GuideFrontmatter = {
  title: string;
  description: string;
  slug: string;
  route: "studies" | "ausbildung" | "au-pair" | "language-course" | "fsj-bfd" | "general";
  publishedAt: string;
  updatedAt: string;
  lastReviewed: string;
  author: string;
  readingTime: string;
  keywords: string[];
  faq?: { question: string; answer: string }[];
};

const CONTENT_DIR = path.join(process.cwd(), "content", "guides");

export function getGuideSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getGuideBySlug(slug: string): { meta: GuideFrontmatter; content: string } | null {
  const full = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(full)) return null;
  const raw = fs.readFileSync(full, "utf8");
  const { data, content } = matter(raw);
  const meta = data as GuideFrontmatter;
  // Wrap raw HTML tables so they scroll horizontally instead of overflowing on mobile.
  const scrollableContent = content.replace(
    /<table\b[\s\S]*?<\/table>/g,
    (table) => `<div className="my-6 w-full overflow-x-auto">${table}</div>`
  );
  return { meta: { ...meta, slug: meta.slug || slug }, content: scrollableContent };
}

export function getAllGuides(): GuideFrontmatter[] {
  return getGuideSlugs()
    .map((slug) => getGuideBySlug(slug)?.meta)
    .filter((m): m is GuideFrontmatter => Boolean(m))
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getGuidesByRoute(route: string): GuideFrontmatter[] {
  return getAllGuides().filter((g) => g.route === route);
}
