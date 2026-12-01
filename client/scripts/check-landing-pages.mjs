// Self-check for the search landing pages: node scripts/check-landing-pages.mjs
import assert from 'node:assert/strict';
import { HOME_FAQS, LANDING_PAGES } from '../src/data/seoLandingPages.js';
import { LANDING_SLUGS } from '../src/data/landingSlugs.js';
import { ROUTE_SEO } from '../src/utils/seoRoutes.js';
import { bannedClaims } from '../../server/src/services/ai/guards.js';

// Routes, footer links and content must name the same pages.
assert.deepEqual(LANDING_PAGES.map((page) => page.slug), LANDING_SLUGS, 'landingSlugs.js and seoLandingPages.js drifted apart');
assert.equal(new Set(LANDING_SLUGS).size, LANDING_SLUGS.length, 'duplicate slug');

const words = (text) => String(text).split(/\s+/).filter(Boolean).length;
const titles = new Set();
for (const page of LANDING_PAGES) {
  const where = `/${page.slug}`;
  assert.ok(/^[a-z0-9-]+$/.test(page.slug), `${where}: slug must be lower-case words and hyphens`);
  assert.ok(ROUTE_SEO[where], `${where}: missing from ROUTE_SEO`);
  assert.ok(page.title.length <= 60, `${where}: title is ${page.title.length} characters; Google cuts at ~60`);
  assert.ok(page.description.length <= 158, `${where}: description is ${page.description.length} characters; Google cuts at ~158`);
  assert.ok(!titles.has(page.title), `${where}: title repeats another page's`);
  titles.add(page.title);
  assert.ok(page.nav && page.h1 && page.intro && page.shop?.to, `${where}: missing nav, h1, intro or shop link`);

  const text = [page.h1, page.intro, ...page.sections.flatMap((s) => [s.heading, ...(s.body || []), ...(s.bullets || [])]), ...page.faqs.flatMap((f) => [f.question, f.answer])].join(' ');
  assert.ok(words(text) >= 250, `${where}: only ${words(text)} words; thin pages do not rank`);
  assert.deepEqual(bannedClaims(text), [], `${where}: banned marketing claim`);
}
// No two pages anywhere on the site may share a title: they would compete for the same search.
const allTitles = Object.entries(ROUTE_SEO).map(([path, meta]) => [path, meta.title.toLowerCase()]);
for (const [path, title] of allTitles) {
  const clash = allTitles.find(([other, otherTitle]) => other !== path && otherTitle === title);
  assert.ok(!clash, `${path} and ${clash?.[0]} share the title "${title}"`);
}
assert.deepEqual(bannedClaims(HOME_FAQS.map((f) => `${f.question} ${f.answer}`).join(' ')), [], 'home FAQ: banned marketing claim');

console.log(`landing pages ok: ${LANDING_PAGES.length} pages, ${LANDING_PAGES.map((p) => words([p.intro, ...p.sections.flatMap((s) => [...(s.body || []), ...(s.bullets || [])]), ...p.faqs.map((f) => f.answer)].join(' '))).join('/')} words`);
