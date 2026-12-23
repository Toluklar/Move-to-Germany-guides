import fs from 'fs';
import path from 'path';

const root = process.cwd();
const guidesDir = path.join(root, 'content', 'guides');
const files = fs.readdirSync(guidesDir).filter(f => f.endsWith('.mdx'));
const errors = [];
const warns = [];

const required = ['title','description','slug','route','publishedAt','updatedAt','lastReviewed','author','readingTime','keywords','faq'];
const allowedRoutes = new Set(['studies','ausbildung','au-pair','language-course','fsj-bfd','general']);

function fmVal(text, key){
  const m = text.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
  if (!m) return null;
  return m[1].trim().replace(/^"/, '').replace(/"$/, '').replace(/^'/, '').replace(/'$/, '');
}

for (const file of files) {
  const full = path.join(guidesDir, file);
  let text = fs.readFileSync(full, 'utf8').replace(/^\uFEFF/, '');
  const slug = file.replace(/\.mdx$/, '');

  for (const key of required) {
    if (!new RegExp(`^${key}:`, 'm').test(text)) errors.push(`${file}: missing frontmatter field ${key}`);
  }
  const fmSlug = fmVal(text,'slug');
  if (fmSlug && fmSlug !== slug) errors.push(`${file}: slug (${fmSlug}) does not match filename (${slug})`);
  const route = fmVal(text,'route');
  if (route && !allowedRoutes.has(route)) errors.push(`${file}: invalid route ${route}`);
  if (!text.startsWith('---')) errors.push(`${file}: missing frontmatter start ---`);
  if (!(text.includes('\n---\n', 4) || text.includes('\n---\r\n',4))) errors.push(`${file}: missing frontmatter end ---`);

  const pipeTable = text.split(/\r?\n/).find(line => /^\s*\|.+\|\s*$/.test(line) && line.includes('|---'));
  if (pipeTable) errors.push(`${file}: markdown pipe table detected (use HTML <table>)`);

  for (const m of text.matchAll(/\]\((\/guides\/([a-z0-9-]+))\)/g)) {
    const target = path.join(guidesDir, `${m[2]}.mdx`);
    if (!fs.existsSync(target)) errors.push(`${file}: broken internal guide link ${m[1]}`);
  }
  for (const m of text.matchAll(/\]\((\/[^)\s]*)\)/g)) {
    const p = m[1];
    if (p.includes('//')) errors.push(`${file}: malformed internal link ${p} (double slash)`);
    if (!/^\/(?:tools|routes|guides|checklist|resources|about|contact|disclaimer|privacy-policy|imprint|editorial-policy|glossary)(?:\/|$)/.test(p)) continue;
    if (p.startsWith('/guides/')) continue;
    if (/^\/routes\/(studies|ausbildung|au-pair|language-course|fsj-bfd)$/.test(p)) continue; // dynamic route pages
    const candidates = [
      path.join(root, 'src', 'app', p.replace(/^\//,''), 'page.tsx'),
      path.join(root, 'src', 'app', p.replace(/^\//,''), 'page.mdx'),
      path.join(root, 'src', 'app', p.replace(/^\//,''), 'route.ts'),
    ];
    const known = new Set(['/guides','/tools','/resources','/checklist','/about','/contact','/disclaimer','/privacy-policy','/imprint','/editorial-policy','/glossary']);
    if (!known.has(p) && !candidates.some(c => fs.existsSync(c))) {
      errors.push(`${file}: could not verify internal link ${p}`);
    }
  }

  const amountRe = /(?:€\s?\d[\d.,]*|\d[\d.,]*\s?(?:EUR|euros?)\b)/gi;
  for (const m of text.matchAll(amountRe)) {
    const raw = m[0];
    const idx = m.index || 0;
    const ctx = text.slice(Math.max(0, idx-30), idx+60);
    warns.push(`${file}: possible hardcoded amount "${raw}" -> ${ctx.replace(/\s+/g,' ').trim()}`);
  }

  if (/[\uFFFD]/.test(text)) errors.push(`${file}: contains replacement/mojibake characters`);
  if (/[\u4e00-\u9fff\u3040-\u30ff]/.test(text)) errors.push(`${file}: contains unexpected CJK characters (possible mojibake)`);
  if (/\bguaranteed\s+(visa|admission|approval|job|outcome)/i.test(text) && !/(no one can guarantee|not guaranteed|never guarantee|without.*guarantee|no guaranteed|promise guaranteed|guaranteed outcomes|guaranteed visa or job claims|guaranteed visa\/admission|"guaranteed)/i.test(text)) {
    errors.push(`${file}: contains risky guarantee claim`);
  }
  if (/100%\s+(success|guaranteed)/i.test(text)) errors.push(`${file}: contains risky guarantee claim`);
}

const slugs = files.map(f=>f.replace(/\.mdx$/,''));
const seen = new Set();
for (const s of slugs){ if(seen.has(s)) errors.push(`duplicate slug: ${s}`); seen.add(s); }

console.log(`Checked ${files.length} guides.`);
if (warns.length) {
  console.log(`\nWarnings (${warns.length}) - manual review recommended; warnings do not fail CI.`);
  for (const w of warns) console.log('WARN:', w);
}
if (errors.length) {
  console.log(`\nErrors (${errors.length}):`);
  for (const e of errors) console.log('ERROR:', e);
  process.exit(1);
}
console.log('No errors found.');
