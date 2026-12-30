// HTML rendering. Pure functions: (copy, data, asset hashes) -> string.
import { createHash } from 'node:crypto';
import { site, projects, derived } from './data.mjs';
import { languages, defaultLanguage } from './langs.mjs';

// ---------------------------------------------------------------- helpers
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Replace {placeholders}; an unknown placeholder is a build error, never a silent typo. */
export function fmt(str, vars) {
  return str.replace(/\{(\w+)\}/g, (m, k) => {
    if (!(k in vars)) throw new Error(`Unknown placeholder ${m} in: ${str.slice(0, 80)}`);
    return vars[k];
  });
}

// Content-Security-Policy, delivered as a <meta> because GitHub Pages cannot set response headers.
// Nothing is allowed except: our own scripts and stylesheet, images from this site and data: URIs, inline style
// attributes (the design passes its custom properties that way), and the one tiny inline script below, by hash.
// No network requests (connect-src falls back to 'none'), no fonts, no frames, no plugins, no forms, no <base>.
const JS_FLAG = "document.documentElement.classList.add('js')";
const sha = (s) => `'sha256-${createHash('sha256').update(s).digest('base64')}'`;
const csp = (inlineScripts = []) =>
  [
    "default-src 'none'",
    "img-src 'self' data:",
    "style-src 'self'",
    "style-src-attr 'unsafe-inline'",
    `script-src 'self'${inlineScripts.map((s) => ` ${sha(s)}`).join('')}`,
    "base-uri 'none'",
    "form-action 'none'",
    "object-src 'none'",
    'upgrade-insecure-requests',
  ].join('; ');

// Relative on purpose: the page works from any folder, from a file:// path, or under a sub-path.
// Pages of other languages sit one folder down ("fr/"), so renderPage() points this at "../assets/" for them.
let A = 'assets/';

const ICONS = {
  download: '<path d="M12 4v11"/><path d="m6.5 10 5.5 5.5L17.5 10"/><path d="M5 20h14"/>',
  arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.6"/><path d="m4 8 8 5.8L20 8"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
};
const icon = (name, cls = '') =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

const GITHUB_MARK =
  '<svg class="icon" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-1.96c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>';

const YOUTUBE_MARK =
  '<svg class="icon" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/></svg>';

const INSTAGRAM_MARK =
  '<svg class="icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true" focusable="false"><rect x="1.6" y="1.6" width="20.8" height="20.8" rx="5.8"/><circle cx="12" cy="12" r="4.9"/><circle cx="17.9" cy="6.1" r="1.35" fill="currentColor" stroke="none"/></svg>';

/** Wrap each word in a span (own chrome gradient, staggered entrance). Spaces stay real spaces, so lines wrap and screen readers read normally. */
const words = (s, from = 0) => s.split(' ').map((w, i) => `<span class="w" style="--i:${from + i}">${w}</span>`).join(' ');

const tricolor ='<span class="tricolor" aria-hidden="true"><i></i><i></i><i></i></span>';

// ---------------------------------------------------------------- pieces
const ratioNumber = (ratio) => {
  const [w, h] = ratio.split('/').map(Number);
  return (w / h).toFixed(4);
};

function projectArt(p, t, sizes) {
  const a = p.art;
  if (a.kind === 'pipeline') return pipelineArt(t);
  return `<img src="${A}${a.name}-${a.w}.webp" srcset="${A}${a.name}-${a.small}.webp ${a.small}w, ${A}${a.name}-${a.w}.webp ${a.w}w" sizes="${sizes}" width="${a.w}" height="${a.h}" alt="${esc(t.artAlt)}" loading="lazy" decoding="async" style="object-position:${a.pos}">`;
}

/** The studio has no picture: its pipeline is drawn from the step names in the copy files. */
function pipelineArt(t) {
  const labels = t.pipeline;
  const n = 6;
  const xs = Array.from({ length: n }, (_, i) => 60 + (i * 480) / (n - 1));
  const nodes = xs
    .map(
      (x, i) =>
        `<g><circle class="pn-ring" cx="${x}" cy="84" r="19"/><circle class="pn-dot" cx="${x}" cy="84" r="7"/><text class="pn-num" x="${x}" y="40" text-anchor="middle">${i + 1}</text>${labels[i] ? `<text class="pn-label" x="${x}" y="134" text-anchor="middle">${esc(labels[i])}</text>` : ''}</g>`,
    )
    .join('');
  return `<svg class="pipeline-art" viewBox="0 0 600 168" role="img" aria-label="${esc(t.artAlt)}" focusable="false"><line class="pn-line" x1="60" y1="84" x2="540" y2="84"/><line class="pn-pulse" x1="60" y1="84" x2="540" y2="84" pathLength="100"/><g aria-hidden="true">${nodes}</g></svg>`;
}

const projectVars = (p, t) => ({ ...derived, version: p.version ?? '', name: t.name });

const repoUrl = (p) => `${site.orgUrl}/${p.repo}`;

// The latest release, never a versioned file: the link can't go stale or 404 when a new build is out.
const downloadUrl = (p) => `${site.orgUrl}/${p.releases}/releases/latest`;
const downloadKey = (p, c, label, vars) => p.releases
  ? `<a class="btn btn--metal btn--get" href="${downloadUrl(p)}" aria-label="${esc(fmt(c.a11y.download, vars))}">${icon('download', 'icon--sm')}<span>${label}</span></a>`
  : '';

const repoLink = (p, c) =>
  `<a class="repo-note repo-note--link" href="${repoUrl(p)}">${GITHUB_MARK}<span>${c.projects.viewRepo}</span></a>`;

const statusPill = (p, c, extra = '') =>
  `<p class="status${extra}" data-status="${p.status}"><span class="dot" aria-hidden="true"></span>${c.projects.statuses[p.status]}</p>`;

/** A project's icon in the store list: its own app icon, or a drawn one for the studio. Decorative: the name sits beside it. */
function appIcon(p) {
  if (!p.icon) {
    return '<svg class="app__icon app__icon--drawn" viewBox="0 0 96 96" aria-hidden="true" focusable="false"><path d="M24 62 48 34l24 28" fill="none" stroke="#cbc3ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="62" r="9" fill="#cbc3ff"/><circle cx="48" cy="34" r="9" fill="#fbf8f0"/><circle cx="72" cy="62" r="9" fill="#cbc3ff"/></svg>';
  }
  return `<img class="app__icon${p.icon === 'photo' ? ' app__icon--photo' : ''}" src="${A}app-${p.id}-256.webp" width="256" height="256" alt="" loading="lazy" decoding="async">`;
}

/** One line of the store: icon, name and one sentence, the facts, then what you can do with it. */
/**
 * The picture at the top of a tile. A game shows its illustration edge to edge. Anything else shows a window of itself
 * on a stage: its artwork when that is a screenshot, otherwise the first picture of its gallery (a wide banner made
 * for a black page is not used here).
 */
function tileArt(p, t) {
  const a = p.art;
  if (!a) return '';
  const sizes = '(min-width: 900px) 520px, 86vw';
  if (p.tile) return `<figure class="app__art app__art--window app__art--drawing"><img src="${A}gallery/${p.tile.name}.svg" width="${p.tile.w}" height="${p.tile.h}" alt="${esc(t.tileAlt)}" loading="lazy" decoding="async"></figure>`;
  if (p.kind === 'game' || a.kind === 'pipeline') return `<figure class="app__art">${projectArt(p, t, sizes)}</figure>`;
  const g = a.w / a.h < 2 ? null : p.gallery?.[0];
  let img = projectArt(p, t, sizes);
  if (g) {
    img = g.kind === 'svg'
      ? `<img src="${A}gallery/${g.name}.svg" width="${g.w}" height="${g.h}" alt="${esc(t.gallery[0])}" loading="lazy" decoding="async">`
      : `<img src="${A}gallery/${g.name}-${g.thumb}.webp" srcset="${A}gallery/${g.name}-${g.thumb}.webp ${g.thumb}w, ${A}gallery/${g.name}-${g.full}.webp ${g.full}w" sizes="${sizes}" width="${g.w}" height="${g.h}" alt="${esc(t.gallery[0])}" loading="lazy" decoding="async">`;
  }
  return `<figure class="app__art app__art--window${g?.kind === 'svg' ? ' app__art--drawing' : ''}">${img}</figure>`;
}

function appRow(p, c, material) {
  const t = c.projects.items[p.id];
  const vars = projectVars(p, t);
  const repoKey = p.public
    ? `<a class="btn btn--icon" href="${repoUrl(p)}" aria-label="${esc(`${t.name}: ${c.projects.viewRepo}`)}">${GITHUB_MARK}</a>`
    : '';
  const facts = [p.releases ? `<span class="app__version">v${esc(p.version)}</span>` : '', p.platform ? `<span>${esc(p.platform)}</span>` : ''];
  return `
          <li class="app ${material}" data-project="${p.id}" style="--tint:${p.tint}">
            ${tileArt(p, t)}
            ${appIcon(p)}
            <div class="app__main">
              <h4 class="app__name">${esc(t.name)}</h4>
              <p class="app__tag">${fmt(t.tagline, vars)}</p>
              <p class="app__meta"><span class="app__kind">${c.projects.kinds[p.kind]}</span>${facts.join('')}</p>
            </div>
            <div class="app__keys">
              ${downloadKey(p, c, c.projects.download, vars) || statusPill(p, c, ' status--slot')}
              ${repoKey}
              <a class="app__more" href="${p.slug}/" data-open="dlg-${p.id}" aria-haspopup="dialog" aria-label="${esc(fmt(c.a11y.details, vars))}"><span>${c.projects.details}</span>${icon('arrow', 'icon--sm')}</a>
            </div>
          </li>`;
}

/**
 * A list of products. What you can download today stands on a raised plate; what is still being made sits in a well
 * cut into the surface. A project moves up as soon as it has `releases`.
 */
/** Out to download, but still being tuned: a shelf of its own between what is ready and what is on the bench. */
const inBeta = (p) => p.releases && p.status === 'beta';

const productList = (list, c, material, label) => `
        <ul class="shelf__list reveal" aria-labelledby="${label}">${list.map((p) => appRow(p, c, material)).join('')}
        </ul>`;

function specRows(p, c, t, vars) {
  const L = c.projects;
  // The version already sits above the title: repeat it here only when it needs a note.
  const rows = [];
  if (p.version && t.versionNote) rows.push([t.versionLabel || L.labels.version, `v${p.version}, ${t.versionNote}`]);
  for (const [k, v] of t.specs) rows.push([k, fmt(v, vars)]);
  return rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
}

/** The strip under a project's name: version, status, platform and, once public, the sources. */
function facts(p, c) {
  const L = c.projects;
  const rows = [
    p.releases ? [L.labels.version, `v${p.version}`] : null,
    [L.labels.status, statusPill(p, c)],
    p.platform ? [L.labels.platform, esc(p.platform)] : null,
    p.public ? [L.sourceLabel, repoLink(p, c)] : null,
  ].filter(Boolean);
  return `<dl class="facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
}

/** A screenshot that opens full size. */
const zoomable = (c, { thumb, thumbW, full, fullW, w, h, label, sizes, alt = '' }) =>
  `<button class="shot__open shot__frame" type="button" data-zoom="${full}" data-zoom-alt="${esc(label)}" data-zoom-w="${w}" data-zoom-h="${h}" aria-haspopup="dialog" aria-label="${esc(label)} (${c.projects.enlarge})">
              <img src="${thumb}" srcset="${thumb} ${thumbW}w, ${full} ${fullW}w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">
            </button>`;

const slide = (kind, w, h, body, extra = '') => `<figure class="shot shot--${kind}${extra}" style="--ar:${(w / h).toFixed(4)}">${body}</figure>`;

/**
 * The pictures of a sheet. With screenshots, a rail: each shot with its caption, and the project's artwork.
 * Without, the artwork alone. A project whose only picture is its icon, already beside the name, has none.
 * Thumbnails load lazily (a closed dialog is display:none, so nothing is fetched until it opens).
 */
function media(p, c, t, id, h) {
  const a = p.art;
  if (!a) return '';
  if (!p.gallery?.length) {
    return `<div class="sheet__art" style="--ar:${ratioNumber(a.ratio)}">${projectArt(p, t, '(min-width: 1000px) 920px, 92vw')}</div>`;
  }
  const L = c.projects;
  const cover = a.kind === 'img'
    ? slide('cover', a.w, a.h, zoomable(c, { thumb: `${A}${a.name}-${a.small}.webp`, thumbW: a.small, full: `${A}${a.name}-${a.w}.webp`, fullW: a.w, w: a.w, h: a.h, label: t.artAlt, sizes: '(min-width: 820px) 760px, 88vw' }))
    : '';
  const shots = p.gallery.map((g, i) => {
    const caption = t.gallery[i];
    if (g.kind === 'svg') {
      return slide('svg', g.w, g.h, `<span class="shot__frame"><img src="${A}gallery/${g.name}.svg" width="${g.w}" height="${g.h}" alt="${esc(caption)}" loading="lazy" decoding="async"></span><figcaption>${caption}</figcaption>`, g.light ? ' shot--light' : '');
    }
    const shot = zoomable(c, { thumb: `${A}gallery/${g.name}-${g.thumb}.webp`, thumbW: g.thumb, full: `${A}gallery/${g.name}-${g.full}.webp`, fullW: g.full, w: g.w, h: g.h, label: caption, sizes: g.kind === 'wide' ? '(min-width: 820px) 520px, 88vw' : '280px' });
    return slide(g.kind, g.w, g.h, `${shot}
            <figcaption aria-hidden="true">${caption}</figcaption>`);
  });
  // artwork that is itself a screen opens the rail; a wide banner closes it, so a real picture comes first
  const rail = a.w / a.h < 2 ? [cover, ...shots] : [...shots, cover];
  const label = t.galleryLabel || L.screenshots;
  const key = (step, name, extra) => `<button class="btn btn--icon media__key${extra}" type="button" data-slide="${step}" aria-label="${esc(name)}">${icon('arrow', 'icon--sm')}</button>`;
  return `<section class="media" aria-labelledby="${id}">
          <div class="media__head">
            <${h} id="${id}" class="sheet__h">${label}</${h}>
            <div class="media__nav">${key(-1, c.a11y.previous, ' media__key--back')}${key(1, c.a11y.next, '')}</div>
          </div>
          <div class="media__track" role="group" aria-labelledby="${id}" tabindex="0">${rail.join('')}</div>
        </section>`;
}

/** What a sheet says about a product. The home page shows it in a dialog; the product's own page lays it in the page. */
function sheetContent(p, c, { id, title, sub }) {
  const t = c.projects.items[p.id];
  const L = c.projects;
  const vars = projectVars(p, t);
  return `<header class="sheet__head">
          ${appIcon(p)}
          <div class="sheet__id">
            <p class="kicker">${L.kinds[p.kind]}</p>
            <${title} id="${id}-title" class="sheet__title">${esc(t.name)}</${title}>
            <p class="sheet__tag">${fmt(t.tagline, vars)}</p>
          </div>${p.releases ? `
          <p class="sheet__get">${downloadKey(p, c, L.download, vars)}</p>` : ''}
        </header>
        ${facts(p, c)}
        ${media(p, c, t, `${id}-media`, sub)}
        <div class="sheet__body">
          <p class="sheet__summary">${fmt(t.summary, vars)}</p>
          <div class="sheet__cols">
            <section aria-labelledby="${id}-hl">
              <${sub} id="${id}-hl" class="sheet__h">${L.highlights}</${sub}>
              <ul class="ticks">${t.highlights.map(([lead, text]) => `<li><strong>${fmt(lead, vars)}</strong><span>${fmt(text, vars)}</span></li>`).join('')}</ul>
            </section>
            <aside aria-labelledby="${id}-gl">
              <${sub} id="${id}-gl" class="sheet__h">${L.glance}</${sub}>
              <dl class="specs well">${specRows(p, c, t, vars)}</dl>
            </aside>
          </div>
        </div>`;
}

function dialog(p, c) {
  return `
    <dialog class="sheet" id="dlg-${p.id}" aria-labelledby="dlg-${p.id}-title">
      <div class="sheet__panel plate">
        <button class="sheet__close btn btn--icon" type="button" data-close aria-label="${c.a11y.close}">${icon('close')}</button>
        <div class="sheet__scroll">
        ${sheetContent(p, c, { id: `dlg-${p.id}`, title: 'h3', sub: 'h4' })}
        </div>
      </div>
    </dialog>`;
}

/**
 * The contact entry. The address is NOT written in the HTML: it is split in two data attributes and joined by
 * main.js, so address harvesters find nothing. The button opens a small menu (write, copy, open in Gmail).
 * Without JavaScript a plain "name [at] domain [dot] com" line takes its place.
 */
function contactMenu(c) {
  const user = site.emailUser;
  const domain = site.emailDomain;
  const L = c.contact;
  const labels = { label: L.label, write: L.write, copy: L.copy, copied: L.copied, gmail: L.gmail, subject: L.subject };
  return `<span class="contact" data-contact data-u="${user}" data-d="${domain}" data-labels="${esc(JSON.stringify(labels))}">
          <button class="btn btn--soft contact__btn" type="button" aria-expanded="false" aria-controls="contact-panel" aria-haspopup="true">${icon('mail')}<span>${c.hero.ctaContact}</span></button>
          <span class="contact__plain">${L.plain} ${user} [at] ${domain.replace(/\./g, ' [dot] ')}</span>
          <div class="contact__panel plate" id="contact-panel" role="group" aria-label="${esc(L.label)}" hidden></div>
        </span>`;
}

/** How a section opens: its name set into a hairline that runs out on both sides, and a line of text when there is one. */
const chapter = (id, title, note = '') => `<header class="chapter reveal">
      <h2 class="chapter__title" id="${id}">${title}</h2>${note ? `
      <p class="chapter__note">${note}</p>` : ''}
    </header>`;

// ---------------------------------------------------------------- pages
const plain = (html) => String(html).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&');

/**
 * The EN | FR switch. Plain links between real pages: no script, no cookie, no stored choice.
 * `tail` is the page's own folder under its language: none for the home page, "<slug>/" for a product's page.
 */
function languageSwitch(c, here, up, tail = '') {
  const items = languages
    .map((l) => {
      const href = l === here ? './' : `${up}${l.path}${tail}` || './';
      const current = l === here ? ' aria-current="page"' : '';
      return `<a href="${href}" lang="${l.code}" hreflang="${l.code}" aria-label="${esc(l.native)} (${l.short})"${current}><span aria-hidden="true">${l.short}</span></a>`;
    })
    .join('');
  return `<div class="lang" role="group" aria-label="${esc(c.a11y.language)}" data-lang>${items}</div>`;
}

/** The <head> of a page. `address(l)` is the page's URL in language l: it gives the canonical link and the alternates. */
function head(c, here, up, hashes, { title, description, address, image, graph, preload = '' }) {
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="max-image-preview:large">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<meta http-equiv="Content-Security-Policy" content="${csp([JS_FLAG])}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="theme-color" content="#0e1523">
<link rel="canonical" href="${address(here)}">
${languages.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${address(l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${address(defaultLanguage)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.org}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${address(here)}">
<meta property="og:locale" content="${here.locale}">
${languages.filter((l) => l !== here).map((l) => `<meta property="og:locale:alternate" content="${l.locale}">`).join('\n')}
<meta property="og:image" content="${image.url}">
<meta property="og:image:width" content="${image.w}">
<meta property="og:image:height" content="${image.h}">
<meta property="og:image:alt" content="${esc(image.alt)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="${A}favicon-32.png">
<link rel="apple-touch-icon" href="${A}apple-touch-icon.png">${preload}
<link rel="stylesheet" href="${up}styles.css?v=${hashes.css}">
<script>${JS_FLAG}</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>
</head>`;
}

const publisher = { '@type': 'Organization', name: site.org, url: `${site.url}/` };

/**
 * The menu. On the home page its keys go to the sections. On a product's page they lead back to them (`home`), and
 * the key of the shelf the product sits on is lit, so a visitor who arrives from a search knows where they are.
 */
function menu(c, here, up, { home = '', lit = '', tail = '' } = {}) {
  const key = (id, word) => `<li><a href="${id === 'top' && home ? home : `${home}#${id}`}"${id === lit ? ' aria-current="true"' : ''}>${word}</a></li>`;
  return `<header class="nav-wrap">
  <nav class="nav" aria-label="${c.a11y.mainNav}" data-nav>
    <ul class="nav__links">
      ${key('top', c.nav.home)}
      ${key('projects', c.nav.projects)}${projects.some(inBeta) ? `
      ${key('beta', c.beta.eyebrow)}` : ''}
      ${key('bench', c.bench.eyebrow)}
      ${key('install', c.nav.install)}
    </ul>
    ${languageSwitch(c, here, up, tail)}
  </nav>
</header>`;
}

/** The foot of a page. `home` is where the mark leads, `contact` what the contact link falls back on without JavaScript. */
function footer(c, { home = '#top', contact = '#top' } = {}) {
  return `<footer class="footer">
  <div class="container footer__base">
    <span class="footer__mark"><a class="footer__home" href="${home}" aria-label="${esc(c.nav.home)}"><img src="${A}mark-160.webp" width="54" height="36" alt="" loading="lazy" decoding="async"></a><span>${fmt(c.footer.rights, derived)}</span></span>
    <nav class="footer__nav" aria-label="${esc(c.a11y.footerNav)}">
      <a href="${contact}" data-contact-jump>${icon('mail')}<span>${c.hero.ctaContact}</span></a>
      <a href="${site.orgUrl}">${GITHUB_MARK}<span>GitHub</span></a>
      <a href="${site.youtubeUrl}">${YOUTUBE_MARK}<span>YouTube</span></a>
      <a href="${site.instagramUrl}">${INSTAGRAM_MARK}<span>Instagram</span></a>
    </nav>
    <span class="madein">${tricolor}<span>${c.footer.madeIn}</span></span>
  </div>
</footer>`;
}

const lightbox = (c) => `<dialog class="lightbox" id="lightbox" aria-label="${esc(c.projects.screenshots)}">
      <button class="lightbox__close btn btn--icon" type="button" data-close-lightbox aria-label="${c.a11y.close}">${icon('close')}</button>
      <img class="lightbox__img" alt="" decoding="async">
    </dialog>`;

export function renderPage(c, hashes) {
  const lang = c.lang;
  const here = languages.find((l) => l.code === lang);
  const up = '../'.repeat(here.path.split('/').filter(Boolean).length); // how far this page is from the site root
  A = `${up}assets/`;

  const organization = {
    ...publisher,
    logo: `${site.url}/assets/icon-192.png`,
    slogan: `${c.hero.title1} ${c.hero.title2}`,
    description: c.meta.description,
    sameAs: [site.orgUrl, site.youtubeUrl, site.instagramUrl],
    address: { '@type': 'PostalAddress', addressCountry: 'FR' },
    knowsLanguage: languages.map((l) => l.code),
  };

  const dialogsHtml = projects.map((p) => dialog(p, c)).join('');

  return `<!doctype html>
<html lang="${lang}" dir="ltr">
${head(c, here, up, hashes, {
    title: c.meta.title,
    description: c.meta.description,
    address: (l) => `${site.url}/${l.path}`,
    image: { url: `${site.url}/assets/og-image.jpg`, w: 1200, h: 630, alt: c.meta.ogAlt },
    graph: [organization, { '@type': 'WebSite', name: site.org, url: `${site.url}/` }], // the second gives search results the site's name
    preload: `\n<link rel="preload" as="image" href="${A}banner-1800.webp" type="image/webp" fetchpriority="high">`,
  })}
<body>
<a class="skip" href="#main">${c.a11y.skip}</a>

${menu(c, here, up)}

<main id="main">

  <section class="hero" id="top" aria-labelledby="hero-title">
    <div class="container hero__display">
      <div class="hero__window">
        <img src="${A}banner-1800.webp" data-mask="${A}monogram-mask.webp" data-relief="${A}monogram-relief.webp" width="1800" height="600" alt="${esc(c.hero.bannerAlt)}" fetchpriority="high" decoding="async">
        <span class="hero__sheen" aria-hidden="true"></span>
        <span class="hero__glint" aria-hidden="true"></span>
      </div>
      <p class="hero__name reveal" style="--d:30ms" data-name="TissByte">TissByte</p>
    </div>
    <div class="container hero__copy">
      <h1 id="hero-title" class="hero__title reveal" style="--d:60ms"><span class="hero__line">${words(c.hero.title1, 0)}</span> <em class="hero__line hero__line--em">${words(c.hero.title2, c.hero.title1.split(' ').length)}</em></h1>
      <div class="hero__cta reveal" style="--d:180ms">
        ${contactMenu(c)}
        <a class="btn btn--soft" href="${site.orgUrl}">${GITHUB_MARK}<span>${c.hero.ctaGithub}</span></a>
      </div>
    </div>
  </section>

  <section class="section" id="projects" aria-labelledby="projects-title">
    <div class="container">
      ${chapter('projects-title', c.projects.eyebrow)}${productList(projects.filter((p) => p.releases && p.status !== 'beta'), c, 'plate', 'projects-title')}
    </div>
    ${dialogsHtml}
    ${lightbox(c)}
  </section>

  ${projects.some(inBeta) ? `<section class="section" id="beta" aria-labelledby="beta-title">
    <div class="container">
      ${chapter('beta-title', c.beta.eyebrow, c.beta.note)}${productList(projects.filter(inBeta), c, 'plate', 'beta-title')}
    </div>
  </section>

  ` : ''}<section class="section" id="bench" aria-labelledby="bench-title">
    <div class="container">
      ${chapter('bench-title', c.bench.eyebrow, c.bench.note)}${productList(projects.filter((p) => !p.releases), c, 'well', 'bench-title')}
    </div>
  </section>

  <section class="section section--last" id="install" aria-labelledby="install-title">
    <div class="container">
      ${chapter('install-title', c.nav.install, c.install.title)}
      <div class="faq plate reveal">
        <details class="faq__item">
          <summary>${c.install.why}</summary>
          <p class="faq__answer">${c.install.intro}</p>
        </details>
        <details class="faq__item">
          <summary>${c.install.how}</summary>
          <ol class="steps">
            ${c.install.steps.map(([title, text], i) => `<li><span class="steps__n" aria-hidden="true">${i + 1}</span><p><strong>${title}</strong> ${text}</p></li>`).join('\n            ')}
          </ol>
          <p class="steps__note">${c.install.older} ${c.install.note}</p>
        </details>
      </div>
    </div>
  </section>

</main>

${footer(c)}

<script src="${up}main.js?v=${hashes.js}" defer></script>
</body>
</html>
`;
}

/**
 * A product's own page: what its sheet says, at an address of its own, so that a search for what the product does can
 * land on it. The <head> carries its own title and description, and a description of the software for machines
 * (name, system, version, download), all read from data.mjs like everything else.
 */
export function renderProduct(c, hashes, p) {
  const here = languages.find((l) => l.code === c.lang);
  const home = '../'; // the page sits one folder below its language's home page
  const up = `${home}${'../'.repeat(here.path.split('/').filter(Boolean).length)}`;
  A = `${up}assets/`;
  const t = c.projects.items[p.id];
  const vars = projectVars(p, t);
  const address = (l) => `${site.url}/${l.path}${p.slug}/`;
  const tagline = plain(fmt(t.tagline, vars));
  const a = p.art;
  const picture = a?.kind === 'img'
    ? { url: `${site.url}/assets/${a.name}-${a.w}.webp`, w: a.w, h: a.h, alt: t.artAlt }
    : { url: `${site.url}/assets/og-image.jpg`, w: 1200, h: 630, alt: c.meta.ogAlt };

  const type = { game: 'VideoGame', app: 'SoftwareApplication' }[p.kind];
  const shots = (p.gallery ?? []).filter((g) => g.kind !== 'svg').map((g) => `${site.url}/assets/gallery/${g.name}-${g.full}.webp`);
  const thing = {
    '@type': type ?? 'WebPage',
    name: t.name,
    description: tagline,
    url: address(here),
    image: a?.kind === 'img' ? picture.url : undefined,
    publisher,
    ...(type && {
      author: publisher,
      applicationCategory: p.kind === 'game' ? 'GameApplication' : p.category ?? 'UtilitiesApplication',
      operatingSystem: p.platform,
      screenshot: shots.length ? shots : undefined,
    }),
    ...(p.releases && { softwareVersion: p.version, downloadUrl: downloadUrl(p), offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' } }),
  };
  const trail = {
    '@type': 'BreadcrumbList',
    itemListElement: [[site.org, `${site.url}/${here.path}`], [t.name, address(here)]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  };
  const others = projects.filter((o) => o !== p).map((o) => `<li><a href="${home}${o.slug}/">${esc(c.projects.items[o.id].name)}</a></li>`).join('');

  return `<!doctype html>
<html lang="${c.lang}" dir="ltr">
${head(c, here, up, hashes, {
    title: fmt(c.projects.pageTitle, { name: t.name, what: t.what }),
    description: `${t.name}. ${tagline}`,
    address,
    image: picture,
    graph: [thing, trail],
  })}
<body>
<a class="skip" href="#main">${c.a11y.skip}</a>

${menu(c, here, up, { home, lit: inBeta(p) ? 'beta' : p.releases ? 'projects' : 'bench', tail: `${p.slug}/` })}

<main id="main" class="product">
  <p class="product__brand"><a class="hero__name" href="${home}" data-name="TissByte">TissByte</a></p>
  <article class="product__panel plate" aria-labelledby="product-title">
        ${sheetContent(p, c, { id: 'product', title: 'h1', sub: 'h2' })}
  </article>
  <div class="container product__ask" id="contact">
    <p>${fmt(c.projects.question, { name: esc(t.name) })}</p>
    ${contactMenu(c)}
  </div>${p.releases ? `
  <p class="container product__start">${fmt(c.projects.start, { faq: `${home}#install` })}</p>` : ''}
  <section class="container product__more" aria-labelledby="others-title">
    ${chapter('others-title', c.projects.others)}
    <ul class="product__others reveal">${others}</ul>
  </section>
  ${lightbox(c)}
</main>

${footer(c, { home, contact: '#contact' })}

<script src="${up}main.js?v=${hashes.js}" defer></script>
</body>
</html>
`;
}

/** The 404 page speaks every language of the site: the visitor's language is not known, and we keep no state to find out. */
export function renderNotFound(copies, hashes) {
  const [first] = copies;
  const blocks = copies
    .map((c) => {
      const l = languages.find((x) => x.code === c.lang);
      return `<section lang="${c.lang}"${c === first ? '' : ' class="lost__alt"'}>
      ${c === first ? `<h1>${c.notFound.heading}</h1>` : `<h2>${c.notFound.heading}</h2>`}
      <p>${c.notFound.text}</p>
      <a class="btn ${c === first ? 'btn--metal' : 'btn--soft'}" href="/${l.path}">${c.notFound.cta}</a>
    </section>`;
    })
    .join('\n    ');
  return `<!doctype html>
<html lang="${first.lang}" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(copies.map((c) => c.notFound.title).join(' · '))}</title>
<meta name="robots" content="noindex">
<meta name="color-scheme" content="dark">
<meta http-equiv="Content-Security-Policy" content="${csp()}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="theme-color" content="#0e1523">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
<link rel="stylesheet" href="/styles.css?v=${hashes.css}">
</head>
<body>
<main class="lost" id="main">
  <div class="lost__panel plate">
    <img src="/assets/mark-480.webp" width="240" height="160" alt="">
    ${blocks}
  </div>
</main>
</body>
</html>
`;
}
