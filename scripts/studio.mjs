// The site's house rules, checked on the sources and on the built pages (docs/STUDIO.md states them in words).
//   node scripts/studio.mjs        (exit code 1 if a rule is broken; run `npm run build` first)
//
// Colour contrast has its own audit (scripts/contrast.mjs). This one covers what a contrast ratio cannot see:
// that every product is presented the same way, that the brand stays above the products, that shapes, sizes and
// words stay inside the limits the design was drawn with.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { projects } from '../src/data.mjs';
import { languages } from '../src/langs.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const css = readFileSync(join(root, 'src/styles.css'), 'utf8');
const broken = [];
const rule = (ok, message) => { if (!ok) broken.push(message); };
const rem = (v) => (v.endsWith('px') ? parseFloat(v) / 16 : parseFloat(v));
const firstRule = (selector) => {
  const at = css.indexOf(`\n${selector} {`);
  return at < 0 ? '' : css.slice(at, css.indexOf('}', at));
};
const sizeOf = (selector) => {
  const m = firstRule(selector).match(/font-size:\s*(?:clamp\()?([\d.]+(?:rem|px))/);
  return m ? rem(m[1]) : NaN;
};

// ---- products: one presentation for all, one colour each
const tints = new Map();
for (const p of projects) {
  rule(/^#[0-9a-f]{6}$/.test(p.tint ?? ''), `${p.id}: no colour of its own (tint) in src/data.mjs`);
  if (tints.has(p.tint)) rule(false, `${p.id} and ${tints.get(p.tint)} share the colour ${p.tint}`);
  tints.set(p.tint, p.id);
  if (p.kind !== 'game' && p.releases) {
    rule(p.kind === 'app', `${p.id}: a downloadable app is filed under "app", like the others, not "${p.kind}"`);
    rule(Boolean(p.tile), `${p.id}: no drawing for its tile (tile) in src/data.mjs`);
  }
  if (p.tile) {
    const file = join(root, 'src/assets/gallery', `${p.tile.name}.svg`);
    rule(existsSync(file), `${p.id}: ${p.tile.name}.svg is missing from src/assets/gallery`);
    if (existsSync(file)) rule(readFileSync(file, 'utf8').includes(p.tint), `${p.id}: its tile drawing does not use its colour ${p.tint}`);
  }
  rule(Boolean(p.art || p.tile), `${p.id}: nothing to show on its tile (art or tile)`);
}

// ---- words: short, plain, the same structure in every language
const BANNED = /—|!|\b(seamless|leverage|unlock|empower|simply|revolutionary|game-changing|révolutionnaire|incroyable|tout simplement|sans effort)\b/i;
const plain = (html) => String(html).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&');
const walk = (value, path, visit) => {
  if (typeof value === 'string') visit(value, path);
  else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`, visit));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) walk(v, path ? `${path}.${k}` : k, visit);
};
for (const lang of languages) {
  const copy = (await lang.copy()).default;
  walk(copy, '', (text, path) => {
    const hit = plain(text).match(BANNED);
    rule(!hit, `[${lang.code}] ${path}: "${hit?.[0]}" is not in the house voice`);
  });
  for (const p of projects) {
    const t = copy.projects.items[p.id];
    if (!t) continue; // the build already refuses a project without copy
    rule(plain(t.tagline).length <= 120, `[${lang.code}] ${p.id}: its one sentence is ${plain(t.tagline).length} characters long (120 at most)`);
    rule(t.highlights.length <= 5, `[${lang.code}] ${p.id}: ${t.highlights.length} highlights (5 at most)`);
    if (p.tile) rule(Boolean(t.tileAlt), `[${lang.code}] ${p.id}: its tile drawing has no description (tileAlt)`);
  }
}

// ---- being found: every product has a page of its own in each language, under a title that fits a search result
for (const lang of languages) {
  const copy = (await lang.copy()).default;
  const home = join(root, 'dist', lang.path, 'index.html');
  const links = existsSync(home) ? readFileSync(home, 'utf8') : '';
  for (const p of projects) {
    const t = copy.projects.items[p.id];
    if (!t) continue;
    const title = copy.projects.pageTitle.replace('{name}', t.name).replace('{what}', t.what ?? '');
    rule(Boolean(t.what), `[${lang.code}] ${p.id}: its page has no title (what)`);
    rule(title.length <= 60, `[${lang.code}] ${p.id}: its page title is ${title.length} characters long (60 at most): "${title}"`);
    rule(existsSync(join(root, 'dist', lang.path, p.slug ?? '', 'index.html')), `[${lang.code}] ${p.id}: no page of its own in dist/${lang.path}${p.slug}/`);
    rule(links.includes(`href="${p.slug}/"`), `[${lang.code}] ${p.id}: the home page does not link to its page`);
  }
}

// ---- hierarchy: the brand's headline stays above a product's name
const headline = sizeOf('.hero__title'), productName = sizeOf('.app__name');
const chapterTitle = (firstRule('.chapter__title').match(/font-size:\s*clamp\([^,]+,[^,]+,\s*([\d.]+)rem\)/) || [])[1];
rule(Number(chapterTitle) <= 2.5, `a section's name reaches ${chapterTitle}rem (2.5rem at most: the headline's own size)`);
rule(productName <= 1.25, `a product name is ${productName}rem (1.25rem at most)`);
rule(headline >= productName * 1.2, `the headline (${headline}rem at its smallest) must stay a fifth above a product name (${productName}rem)`);

// ---- a product tile stays narrower than the monogram
for (const [, value] of css.matchAll(/--tile:\s*(?:clamp\([^;]*,\s*)?([\d.]+)px\)?;/g)) rule(Number(value) <= 264, `a tile can reach ${value}px wide (264px at most)`);

// ---- shapes and sizes
rule(!/border-radius:\s*999px/.test(css), 'a capsule (border-radius: 999px): corners come from the --r-* family');
for (const [, name, value] of css.matchAll(/^\s*--r-(xs|sm|md|lg|xl):\s*([\d.]+)px/gm)) rule(Number(value) <= 16, `--r-${name} is ${value}px (16px at most)`);
for (const [, size] of css.matchAll(/font-size:\s*([\d.]+(?:rem|px))/g)) rule(rem(size) >= 0.6875, `a text set at ${size} (11px at least)`);
for (const selector of ['.btn', '.app__more']) {
  const m = firstRule(selector).match(/min-height:\s*([\d.]+)px/);
  rule(m && Number(m[1]) >= 44, `${selector} is under 44px tall: too small a target`);
}

// ---- the built pages: every section is in the top menu, under the same word as its title
for (const lang of languages) {
  const file = join(root, 'dist', lang.path, 'index.html');
  if (!existsSync(file)) { rule(false, `dist/${lang.path}index.html is missing: run "npm run build" first`); continue; }
  const html = readFileSync(file, 'utf8');
  const menu = html.match(/<ul class="nav__links">([\s\S]*?)<\/ul>/)?.[1] ?? '';
  const words = new Map([...menu.matchAll(/href="#([\w-]+)">([^<]+)</g)].map((m) => [m[1], m[2].trim()]));
  for (const [, id, title] of html.matchAll(/<section class="[^"]*\bsection\b[^"]*" id="([\w-]+)"[\s\S]*?class="chapter__title"[^>]*>([^<]+)</g)) {
    rule(words.has(id), `[${lang.code}] the section "${id}" is not in the top menu`);
    if (words.has(id)) rule(words.get(id) === title.trim(), `[${lang.code}] the menu says "${words.get(id)}" for the section titled "${title.trim()}"`);
  }
}

if (broken.length) {
  console.log(broken.map((b) => `✗ ${b}`).join('\n'));
  console.log(`\n${broken.length} house rule(s) broken. They are explained in docs/STUDIO.md.`);
  process.exit(1);
}
console.log('Every house rule holds (docs/STUDIO.md).');
