// Renders a social preview card for each published blog post: public/og/<slug>.png.
// Usage: npm run og            (only posts without a card)
//        npm run og -- --force (re-render all)
// shortcut: uses the Chrome install on this Mac; set CHROME=/path/to/chrome elsewhere.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const BLOG = join(ROOT, 'src/content/blog');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// Same id Astro's glob loader gives: path without extension, and folder/index.md becomes folder.
export const slugFor = (rel) => rel.replace(/\\/g, '/').replace(/\.(md|mdx)$/, '').replace(/\/index$/, '').toLowerCase();

// shortcut: reads only simple one-line `key: value` frontmatter; enough for title/date/draft.
export function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  return Object.fromEntries(m[1].split(/\r?\n/).map((l) => l.match(/^(\w+):\s*(.*)$/)).filter(Boolean)
    .map(([, k, v]) => [k, v.replace(/^(['"])(.*)\1$/, '$2')]));
}

export const formatDate = (s) =>
  new Date(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : /\.(md|mdx)$/.test(f) ? [p] : [];
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const force = process.argv.includes('--force');
  let made = 0;
  for (const file of walk(BLOG)) {
    const fm = frontmatter(readFileSync(file, 'utf8'));
    if (fm.draft === 'true' || !fm.title) continue;
    const slug = slugFor(relative(BLOG, file));
    const out = join(ROOT, 'public/og', `${slug}.png`);
    if (existsSync(out) && !force) continue;
    const url = pathToFileURL(join(ROOT, 'design/og.html'));
    url.search = new URLSearchParams({ title: fm.title, date: fm.date ? formatDate(fm.date) : '' });
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
      '--window-size=1200,630', `--screenshot=${out}`, url.href], { stdio: 'ignore' });
    console.log(`og: ${slug}.png`);
    made++;
  }
  console.log(made ? `${made} card(s) written to public/og/` : 'og: nothing to do');
}
