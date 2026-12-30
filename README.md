# TissByte.github.io

The website of [TissByte](https://github.com/TissByte), served by GitHub Pages at **https://tissbyte.github.io**.

*Hand-woven software. Built for fun.*

It's a static site with no dependencies and no runtime requests: plain HTML, one CSS file, one small JS file, system fonts and local images. No cookies, no analytics, no third-party calls.

## Run it

Needs Node 20 or later. There's nothing to `npm install`.

```bash
npm run dev        # build, serve on http://localhost:4173, rebuild on every change in src/
npm run build      # build once into dist/
npm run contrast   # WCAG 2.2 AAA contrast audit of the design tokens
npm run standalone # one self-contained HTML file, images inlined as base64, in standalone/ (not deployed)
```

## Where things live

| Path | What it is |
|---|---|
| `src/data.mjs` | Every fact: versions, repo names, statuses, counts. The single source of truth. |
| `src/copy.en.mjs`, `src/copy.fr.mjs` | All the words, one file per language. Facts are pulled in with `{placeholders}` (`{version}`, `{dockLanguages}`, `{year}`…), never retyped. |
| `src/langs.mjs` | The list of languages (English at the root, French in `/fr/`) and the French typography pass. |
| `src/render.mjs` | The HTML: the home page, and a page for each product (`/<slug>/`, `/fr/<slug>/`). |
| `src/styles.css` | The design system ("Soft Hardware"), tokens at the top. |
| `src/main.js` | Progressive enhancement only: reveal, nav, project sheets, contact menu, the liquid metal and the glint on the logo. The page works without it. |
| `src/assets/` | Optimised images (see below). |
| `scripts/build.mjs` | `src/` to `dist/`, plus the consistency checks. |
| `scripts/contrast.mjs` | The contrast audit CI runs. |
| `scripts/standalone.mjs` | Exports the built page as a single HTML file with every image inlined, for sharing or previewing anywhere. |
| `.github/workflows/pages.yml` | Build, audit, deploy. |

## Keeping it consistent

The build fails if a project has no copy, a `{placeholder}` is unknown, an image or `#anchor` or `aria-*` reference points nowhere, an `id` is duplicated, or a page doesn't have exactly one `<h1>`. It also compares every language with English: a missing or extra key, a list of a different length, different `{placeholders}`, an empty string or a long paragraph left untranslated all fail the build. It warns about unused images. CI also runs the contrast audit.

Anything shown in several places (the Dock's number of languages, every version) is derived from `data.mjs`, so a row, a sheet, a product's page and the meta tags can't disagree.

Each product has a page of its own in each language, built from the same data and copy as its sheet, with its own title, description and a machine-readable description of the software. They are all listed in `sitemap.xml`. The page's folder is the product's `slug` in `data.mjs`: an address people keep, so never rename one.

## Updating the content

- **A new release** (say Claude AI Supervisor 0.4.0): change `version` in `src/data.mjs`. The row, the sheet and the specs follow.
- **The source repositories are private for now**: the site does not mention them. Once one opens, set `public: true` on its project in `src/data.mjs` (its row gains a GitHub button, and its sheet a "View on GitHub" link).
- **A download**: every downloadable app has a public `<Product>-Releases` repository that only carries its builds (README with the install steps, one release per version). Set `releases` on the project in `data.mjs` to its name. The project moves to the "Ready to download" shelf, a "Download" key appears on its row and in its sheet and points at that repository's latest release; bump `version` when you publish a new one. A project that can be downloaded but is still being tuned takes `status: 'beta'`: it gets the same key on a shelf of its own, "In beta", between the two. A project without `releases` stays on the bench shelf with its status, which must not read as available: use `unpublished` for a finished version nobody can get yet.
- **A repository goes private again**: set `public: false` on its project in `src/data.mjs`. Its GitHub links disappear.
- **A new project**: add it to `projects` in `data.mjs`, add its image(s) to `src/assets/`, and add its entry under `projects.items` in **both** `copy.en.mjs` and `copy.fr.mjs`.
- **Wording**: edit `copy.en.mjs` and `copy.fr.mjs`. Keep the voice plain and specific, and skip the slogans. In the French file, write ordinary spaces before `: ; ! ? %` and around `« »`: the build turns them into non-breaking spaces.
- **A new language**: add it to `src/langs.mjs`, write `src/copy.<code>.mjs` with the same structure as the English file, and build. The switch, the `hreflang` links and the sitemap follow.

## Design

- **Soft hardware (neumorphism, made precise).** One deep navy surface, lit from the top left. Whatever can be pressed stands out of it (plates, keys, round buttons); whatever holds information is cut into it (labels, displays, specs, screenshots). Every edge carries the same thin light rim, so each shape reads clearly against the black. The only other things on it are, on the first screen, the woven cloth, and a light that passes: no tint, no other texture, nothing glowing behind the monogram. Starting shortly after arrival, it repeats (`--pass`): 4 seconds to cross from left to right, low across the page, braking over the monogram, then a 6 second rest; the cloth, the champagne hairlines, the metal of the monogram and the name under it answer it as it goes by. Sections start with a champagne line, and every dividing line keeps at least 3:1 against what it sits on. All of it is CSS custom properties (`--raise-*`, `--cut-*`, `--convex`, `--concave`) in `src/styles.css`.
- **First screen.** Logo, name, concept (the headline), what we do (one sentence), two actions: the space above the headline matches the space below the actions.
- **The store.** What can be downloaded sits under "Products" on one raised plate; what can be downloaded but is still being tuned has a plate of its own under "In beta", shown only when there is something in beta; what is still being made has its own section, "On the bench", in a well cut into the surface. Each is a list of rows separated by a line that fades at its ends: the app icon, the name and one sentence, the kind, version and platform, then one key (download) and a "Details" link. The whole row opens the details. On a phone the icon sits beside the name only, and the sentence, the facts and the key take the full width.
- **FAQ.** The closing section is a short FAQ, closed by default: why macOS asks to confirm the first launch of an app that is not notarized, and how to open it, in three numbered steps.
- **House rules.** `docs/STUDIO.md` holds the rules the site is designed, written and published by; `npm run check` builds the site, audits its contrast and enforces the rules a script can read (`scripts/studio.mjs`).
- **Backdrop.** Fixed behind the page: a few large out-of-focus spheres of moonlight and a low blue glow. The contrast audit counts their brightest pixel.
- **The banner.** A display, not a framed picture: the monogram floats on the surface. Only the metal of the artwork is shown (its black ground is cut away with the monogram's mask), so there is no border or recess, whatever the page's colour. Around it lies a woven cloth, since weaving is the idea behind the name: a tiny repeating SVG (`src/assets/weave.svg`), barely visible until the light passes across it, and kept clear of the monogram (CSS only; the light stands still with reduced motion). It powers up on load (blur to sharp), as the light passes, the chrome turns to liquid metal (a small WebGL2 shader in `src/main.js`: a relief map, `src/assets/monogram-relief.webp`, gives the letters volume, and the rippling surface reflects a studio of softboxes; without WebGL2, a sheen cut to the shape of the letters, `src/assets/monogram-mask.webp`, runs over it instead), and a glint follows the pointer (fine pointers only; all off with reduced motion).
- **Navigation.** Two small, quiet capsules: the menu (Home and every section of the page, under the same word as its title), centred, and the language switch at the right (on phones it shows only the other language, on the same row). Both are smoked glass with a one-pixel rim that catches the light; a lit key slides to the section you're reading, with a champagne filament under it. Keys are drawn 32px tall inside a 44px target. A product sheet is a step in the history: Back closes it, and its address (`/#supervisor`) opens it.
- **Status as an LED.** Shown in every sheet, and on the rows that have nothing to download. "Released" is a steady green LED, "Not published" a steady silver one; "In development" and "In the lab" send out a slow halo. The word is always there: colour never carries the meaning alone.
- **Languages.** English at `/`, French at `/fr/`, switched with a small `EN | FR` pill at the top right (on phones, a single button for the other language). They're plain links between real pages: there's no automatic redirect, no cookie and no stored choice (the site keeps its "nothing stored" promise), and the link keeps the section you were reading. Each page declares `hreflang` alternates, and the sitemap lists both. The 404 page speaks both languages, since the visitor's is unknown.
- **Contact.** "Contact us" opens a small menu: write an email, copy the address (with a confirmation) or open it in Gmail. The address is never written in the HTML: `data.mjs` holds it, the page splits it into two attributes and `main.js` joins them, so address harvesters find nothing. Without JavaScript a plain "name [at] domain [dot] com" line takes over.
- **Portable by design.** Every URL in the page is relative, so `dist/` works from any folder, from a `file://` path and under a sub-path, with no image repository or CDN involved. All images live in this repository, copied from the projects' own repos (including private ones) at authoring time, so the site never depends on those repos being reachable. A base64-inlined single file exists as an export (`npm run standalone`) but not as the live format: inlined images can't be cached or loaded in parallel and make the page about a third heavier.
- **The detail sheet.** Laid out like a product page: the app icon, name, sentence and "Download" key; a strip of facts (version, status, platform, source); the pictures; then the text, the highlights and the specs.
- **Screenshots.** A project's detail sheet can carry the screenshots from its own README (Claude AI Supervisor has eight, TissByte Cleaning nine, MacOS Dock its two-display illustration). They sit in one rail at a single height, to swipe, scroll or step through with two keys; the project's artwork opens the rail when it is itself a screen and closes it when it is a banner. Thumbnails load lazily; click one to see it full size. Add them under `gallery` in `data.mjs` and put one caption each in every copy file (the build checks the counts match).
- **Motion with a purpose.** Words rise into the headline one after another, rows light up under the pointer and keys sink when pressed. Nothing bounces or flashes.
- **Palette**: a deep navy `#0e1523` for the surface, ink `#fbf8f0`, platinum `#e9e5dd` for the one primary key, champagne `#fbe9c0` for hairlines and small labels. The only blue, white and red left is the small flag beside "Made in France".
- **Type**: system fonts only (SF Pro and New York on Apple devices), so there is no font request.

## Accessibility

The target is WCAG 2.2 AAA.

- Text contrast is at least 7:1 (large text at least 4.5:1) on the lightest plate and the darkest well, with the glow and the brightest highlight counted in. `npm run contrast` proves it. Controls are identified by their label or icon, never by a shadow alone, and every plate turns into an outlined shape under `prefers-contrast: more`.
- A 3px white focus ring set off by a 3px gap, targets of at least 44px, a skip link, landmarks, one `<h1>`, and a native `<dialog>` for the details (focus trap, Esc, focus returns to where it came from).
- It respects `prefers-reduced-motion` (no animation at all), `prefers-contrast: more` and `forced-colors`.
- It works without JavaScript (the details show inline).
- One theme on purpose: dark, like the banner.

## Security

A static page with no backend, no accounts, no forms and no third-party code, so the attack surface is small. What is in place:

- **Content-Security-Policy** (as a `<meta>`, since GitHub Pages can't set headers): only this site's own script and stylesheet, one inline script allowed by hash, images from this site and `data:`, no network requests, no fonts, no frames, no plugins, no forms, no `<base>`. Verified in a browser: an injected inline script, an external image and an iframe are all refused.
- **No third-party requests at all**, no analytics, no cookies, no storage. The only outbound navigations are links the visitor clicks (GitHub, and "Open in Gmail", which carries `noopener noreferrer`).
- **No injection paths.** All copy is written in this repository and escaped where it enters an attribute; the page's JavaScript never reads the URL, cookies or storage, never uses `eval`, and builds DOM from constants.
- **Contact address.** Not present as a ready-made `name@domain` string in the HTML or in the source, so address harvesters find nothing. (It is of course public once the page runs.)
- **CI.** The workflow has no secrets and no dependencies to install; third-party actions are pinned to commit SHAs (Dependabot keeps them current); permissions are none by default, the build job is read-only so a pull request can never publish, and a pull-request run can't cancel a production deploy.
- **Dev server** listens on `127.0.0.1` only and refuses paths outside `dist/`.
- **Repository hygiene.** The history carries one identity (the GitHub no-reply address) and no secrets or personal data; images are re-encoded to strip metadata; the standalone export is git-ignored.

Not possible on GitHub Pages: response headers such as `X-Frame-Options` / `frame-ancestors` (so the page can be framed by another site), HSTS (GitHub enforces HTTPS, and a custom domain can use a CDN to add headers).

## Deploy

Pushing to `main` deploys. The repository is `TissByte/TissByte.github.io` (that name is what makes it the organisation site), with **Settings, Pages, Source: GitHub Actions**.

## Image sources

All images are TissByte's own: the organisation banner and avatar, the TB monogram, and the artwork, screenshots and logos of its projects, re-encoded to WebP into `src/assets/`. The CastleBomb picture is the one in that project's README, and so are the TissByte Cleaning banner and screenshots (the latter are captured on the app's demo data, invented file names, and the sheet says so). MacOS Dock has no screenshots in its repository, so its sheet carries **illustrations** (labelled as such): the Dock bar is drawn for this site as SVG, and the two-display schematic is the Dock project's own. MobiMount shows its window, captured on invented files (the picture of its public releases page). Real screenshots can replace them: add the files to `src/assets/gallery/`, list them under `gallery` in `data.mjs` and give each a caption in each copy file.

Project facts were checked against each repository, its release tags and its changelog. Where a README lags behind, the tag and the changelog win.

© TissByte. Hand-woven software. Built for fun.
